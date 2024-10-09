import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import WaterQualityTable from '../components/WaterQualityTable';
import { deleteAllWaterQualityData, getWaterQualityData, retrieveWaterQualityDataFromDataService } from '../services/waterAPIService';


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
          stationCode: "BC",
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
      expect(screen.getByText('BC')).toBeInTheDocument();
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

      expect(screen.getByText(/no data to display/i)).toBeInTheDocument();
    });
  });

  describe('Wate Quality API calls', () => {
    it('displays error message when fetching fails', async () => {
      
      //Suppress the console.error output to make output cleaner
      const consoleErrorMock = jest.spyOn(console, 'error').mockImplementation(() => {});
      (getWaterQualityData as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch'));

      render(<WaterQualityTable />);
  
      await waitFor(() => expect(getWaterQualityData).toHaveBeenCalledTimes(1));
      expect(screen.getByText(/An error occured!/i)).toBeInTheDocument();

      // Restore console.error after test
      consoleErrorMock.mockRestore();
    });

    it('calls retrieveWaterQualityDataFromDataService when fetch button is clicked', async () => {
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce([]);
      (retrieveWaterQualityDataFromDataService as jest.Mock).mockResolvedValueOnce({});
  
      render(<WaterQualityTable />);
  
      const fetchButton = screen.getByText(/Fetch Water Quality Data/i);
      fireEvent.click(fetchButton);
  
      await waitFor(() => expect(retrieveWaterQualityDataFromDataService).toHaveBeenCalledTimes(1));
    });
    
    it('calls deleteAllWaterQualityData when delete button is clicked', async () => {
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce([]);
      (deleteAllWaterQualityData as jest.Mock).mockResolvedValueOnce({});
  
      render(<WaterQualityTable />);
  
      const deleteButton = screen.getByText(/Delete ALL Data/i);
      fireEvent.click(deleteButton);
  
      await waitFor(() => expect(deleteAllWaterQualityData).toHaveBeenCalledTimes(1));
    });

  });
});
