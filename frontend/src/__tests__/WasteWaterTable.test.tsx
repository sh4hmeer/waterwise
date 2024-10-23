import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import WasteWaterTable from '../components/WasteWaterTable';
import { getWasteWaterData, retrieveWasteWaterDataFromDataService } from '../services/waterAPIService';
import { act } from 'react-dom/test-utils';
import { WasteWaterPromise } from '../types/Promises';

jest.mock('../services/waterAPIService');

describe('Waste Water Table', () => {

  describe('Waste Water React Component', () => {
    it('renders the Waste Water Table component and shows loading state', async () => {
      
      await act(async () => {
        render(<WasteWaterTable />);
      });

      expect(screen.getByText(/Waste Water Table/i)).toBeInTheDocument();
    });

    it('displays no data message when there is no data to display', async () => {
      
      (getWasteWaterData as jest.Mock).mockResolvedValueOnce([]);

      await act(async () => {
        render(<WasteWaterTable />);
      });
      await waitFor(() => expect(getWasteWaterData).toHaveBeenCalledTimes(1));
  
      expect(screen.getByText(/Currently, there is no information to display for this table/i)).toBeInTheDocument();
    });
  });

  describe('Waste Water API Calls', () => {
    it('fetches and displays waste water data', async () => {
      const mockData = [
        {
          id: 1,
          worksName: 'SUROS',
          componentType: 'AVERAGE',
          sampleDate: '2024-10',
          sector: 'WEAPON FOUNDRY',
          value: 2.5,
          unitOfMeasure: 'KG/D',
          frequency: 'DAILY'
        }
      ];
      
      (getWasteWaterData as jest.Mock).mockResolvedValueOnce(mockData);
  
      render(<WasteWaterTable />);
  
      await act(async () => {
        await waitFor(() => expect(getWasteWaterData).toHaveBeenCalledTimes(1));
      });
  
      
      expect(screen.getByText(/SUROS/i)).toBeInTheDocument();
      expect(screen.getByText(/AVERAGE/i)).toBeInTheDocument();
      expect(screen.getByText(/2024-10/i)).toBeInTheDocument();
      expect(screen.getByText(/WEAPON FOUNDRY/i)).toBeInTheDocument();
      expect(screen.getByText(/2.5/i)).toBeInTheDocument();
      expect(screen.getByText(/KG\/D/i)).toBeInTheDocument();
      expect(screen.getByText(/DAILY/i)).toBeInTheDocument();
    });

    it('displays error message when fetching fails without logging to console', async () => {
      const consoleErrorMock = jest.spyOn(console, 'error').mockImplementation(() => {});
      (getWasteWaterData as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch'));
  
      await act(async () => {
        render(<WasteWaterTable />);
      });

      await act(async () => {
        await waitFor(() => expect(getWasteWaterData).toHaveBeenCalledTimes(1));
      });

      expect(screen.getByText(/An error occured with displaying the data/i)).toBeInTheDocument();
  
      consoleErrorMock.mockRestore();
    });
  });
  describe('Waste Water Load All Data functionality', () => {
    it('loads all data when "Load All Data" button is clicked', async () => {
      // Mock data with more than 50 entries
      const mockData = Array.from({ length: 51 }, (_, index) => ({
        id: index + 1,
        worksName: `SUROS ${index + 1}`,
        componentType: 'AVERAGE',
        sampleDate: '2024-10',
        sector: 'WEAPON FOUNDRY',
        value: 2.5,
        unitOfMeasure: 'KG/D',
        frequency: 'DAILY'
      }));
 
      (getWasteWaterData as jest.Mock).mockResolvedValueOnce(mockData);
      render(<WasteWaterTable />);
      // Wait for the water quality table to be rendered
      await waitFor(() => expect(getWasteWaterData).toHaveBeenCalledTimes(1));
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