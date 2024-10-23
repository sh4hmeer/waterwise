import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import WaterQualityTable from '../components/WaterQualityTable';
import { getWaterQualityData, retrieveWaterQualityDataFromDataService } from '../services/waterAPIService';


// Mock the API service functions
jest.mock('../services/waterAPIService');

describe('Water Quality Table', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Water Quality Frontend Components', () => {
    it('displays loading message while fetching data', async () => {
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce([]);
  
      render(<WaterQualityTable />);
  
      expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  
      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));
    });

    it('renders data in the table after fetching', async () => {
      const mockData = [
        {
          id: 1,
          lakeName: "Blue Chalk Lake",
          sampleDate: "2016-05-02",
          ph: 6.39,
          conductance: 22.1,
          alkalinity: 5.61,
          chloride: 0.27,
        },
      ];
  
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(mockData);
  
      render(<WaterQualityTable />);
  
      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));
  
      expect(screen.getByText('Blue Chalk Lake')).toBeInTheDocument();
      expect(screen.getByText('2016-05-02')).toBeInTheDocument();
      expect(screen.getByText('6.39')).toBeInTheDocument();
      expect(screen.getByText('22.1')).toBeInTheDocument();
      expect(screen.getByText('5.61')).toBeInTheDocument();
      expect(screen.getByText('0.27')).toBeInTheDocument();
    });
    
    it('displays "no data" message when data array is empty', async () => {
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce([]);

      render(<WaterQualityTable />);

      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));

      expect(screen.getByText(/Currently, there is no information to display for this table/i)).toBeInTheDocument();
    });
  });

  describe('Wate Quality API calls', () => {
    it('displays error message when fetching fails', async () => {
      
      //Suppress the console.error output to make output cleaner
      const consoleErrorMock = jest.spyOn(console, 'error').mockImplementation(() => {});
      (getWaterQualityData as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch'));

      render(<WaterQualityTable />);
  
      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));
      expect(screen.getByText(/An error occured with displaying the data/i)).toBeInTheDocument();

      // Restore console.error after test
      consoleErrorMock.mockRestore();
    });
  });
  describe('Water Quality Load All Data functionality', () => {
    it('loads all data when "Load All Data" button is clicked', async () => {
      // Mock data with more than 50 entries
      const mockData = Array.from({ length: 51 }, (_, index) => ({
        id: index + 1,
        lakeName: `Lake ${index + 1}`,
        sampleDate: "2023-05-02",
        ph: 7.0 + index / 100,
        conductance: 20.0 + index,
        alkalinity: 5.0 + index / 10,
        chloride: 0.2 + index / 50,
      }));
 
 
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(mockData);
      render(<WaterQualityTable />);
      // Wait for the water quality table to be rendered
      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));
      // Verify initial row count (only first 50 rows should be shown initially)
      const initialRowCount = screen.getAllByRole('row').length;
      expect(initialRowCount).toBe(51); // Including header row
 
 
      // Find and click the "Load All Data" button
      const loadAllButton = screen.getByRole('button', { name: /Load All Data/i });
      fireEvent.click(loadAllButton);
 
 
      // Verify the row count after loading all data
      const updatedRowCount = screen.getAllByRole('row').length;
      expect(updatedRowCount).toBeGreaterThan(initialRowCount); // Full data should be loaded
 
 
      // Find and click the "Collapse Data" button
      const collapseButton = screen.getAllByRole('button', { name: /Collapse Data/i });
 
 
      fireEvent.click(collapseButton[0]);
      // Verify the row count is reduced back to the initial number (50 + header row)
      const collapsedRowCount = screen.getAllByRole('row').length;
      expect(collapsedRowCount).toBe(51); // Back to showing only 50 rows plus header row
 
 
    });
  });
 
});
