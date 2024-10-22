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
  
      expect(screen.getByText(/Sorry! There's currently no data to display/i)).toBeInTheDocument();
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

      expect(screen.getByText(/An error occured!/i)).toBeInTheDocument();
  
      consoleErrorMock.mockRestore();
    });
  });
});