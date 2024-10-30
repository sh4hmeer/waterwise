import React from 'react';
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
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

  describe('Water Quality paganation', () => {
    it('can update the paganation for the table', async () => {
      const mockData = Array.from({ length: 50 }, (_, index) => ({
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
      await act(async () => {
        render(<WasteWaterTable />);
      });

     // Default should be 25 rows per page
     const table = screen.getByTestId('waste-water-table');
     const rows = within(table).getAllByRole('row');

     // Add 1 to account for header row
     expect(rows.length).toBe(mockData.length + 1);

     // Change rows per page to 50
     const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
     fireEvent.mouseDown(rowsPerPageSelect);
     const option25 = screen.getByRole('option', { name: '100' });
     fireEvent.click(option25);

     const updatedRows = within(table).getAllByRole('row');
     expect(updatedRows.length).toBe((mockData.length + 1));
    });
    it('can update the paganation for the table', async () => {
      const mockData = Array.from({ length: 25 }, (_, index) => ({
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
      await act(async () => {
        render(<WasteWaterTable />);
      });

     const table = screen.getByTestId('waste-water-table');
     const rows = within(table).getAllByRole('row');

     // Add 1 to account for header row
     expect(rows.length).toBe(mockData.length + 1);

     // Change rows per page to 50
     const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
     fireEvent.mouseDown(rowsPerPageSelect);
     const option25 = screen.getByRole('option', { name: '100' });
     fireEvent.click(option25);

     const updatedRows = within(table).getAllByRole('row');
     expect(updatedRows.length).toBe((mockData.length + 1));
    });

    it('pagination controls update page correctly', async () => {
      const largerMockData = Array(55).fill(null).map((_, index) => ({
        id: index + 1,
        worksName: `SUROS ${index + 1}`,
        componentType: 'AVERAGE',
        sampleDate: '2024-10',
        sector: 'WEAPON FOUNDRY',
        value: 2.5,
        unitOfMeasure: 'KG/D',
        frequency: 'DAILY'
      }));

      (getWasteWaterData as jest.Mock).mockResolvedValueOnce(largerMockData);

      await act(async () => {
        render(<WasteWaterTable />);
      });


      const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
      fireEvent.mouseDown(rowsPerPageSelect);
      const option25 = screen.getByRole('option', { name: '50' });
      fireEvent.click(option25);

      // Check initial page
      let table = screen.getByTestId('waste-water-table');
      let rows = within(table).getAllByRole('row');
      expect(rows.length).toBe(51); // 51 data rows + 1 header row

      // Go to next page
      const nextPageButton = screen.getByRole('button', { name: 'Go to next page' });
      fireEvent.click(nextPageButton);

      // Check second page
      rows = within(table).getAllByRole('row');
      expect(rows.length).toBe(6); // 5 remaining data rows + 1 header row
    });
  });
 
  // Sorting tests
  describe('sorting', () => {
    beforeEach(() => {
      const mockData = [
        {
          id:  1,
          worksName: `ALPHA`,
          componentType: 'AVERAGE',
          sampleDate: '2024-10',
          sector: 'WEAPON FOUNDRY',
          value: 2.5,
          unitOfMeasure: 'KG/D',
          frequency: 'DAILY'
        },
        {
          id:  2,
          worksName: `BETA`,
          componentType: 'AVERAGE',
          sampleDate: '2024-09',
          sector: 'WEAPON FOUNDRY',
          value: 123.5,
          unitOfMeasure: 'KG/D',
          frequency: 'DAILY'
        },
        {
          id:  3,
          worksName: `OMEGA`,
          componentType: 'AVERAGE',
          sampleDate: '2024-12',
          sector: 'WEAPON FOUNDRY',
          value: 20000.5,
          unitOfMeasure: 'KG/D',
          frequency: 'NEVER'
        },
      ];

      (getWasteWaterData as jest.Mock).mockResolvedValueOnce(mockData);
    })

    it('sorts numeric columns correctly', async () => {
      await act(async () => {
        render(<WasteWaterTable />);
      });

      const phHeader = screen.getByText('Value');
      
      // Click for ascending sort
      fireEvent.click(phHeader);
      let cells = screen.getAllByRole('cell');
      let phValues = cells.filter((_, index) => index % 6 === 2).map(cell => parseFloat(cell.textContent || '0'));
      expect(phValues).toEqual([...phValues].sort((a, b) => a - b));
      
      // Click again for descending sort
      fireEvent.click(phHeader);
      cells = screen.getAllByRole('cell');
      phValues = cells.filter((_, index) => index % 6 === 2).map(cell => parseFloat(cell.textContent || '0'));
      expect(phValues).toEqual([...phValues].sort((a, b) => b - a));
    });

    test('sorts dates correctly', async () => {
      await act(async () => {
        render(<WasteWaterTable />);
      });

      const dateHeader = screen.getByText('Sample Date');
      
      //ascending sort
      fireEvent.click(dateHeader);
      let cells = screen.getAllByRole('cell');
      //Row of cells, date is 2 over compared to water quality, so access cells[2] not cells[1]
      expect(cells[2]).toHaveTextContent('2024-09');
      
      //descending sort
      fireEvent.click(dateHeader);
      cells = screen.getAllByRole('cell');
      expect(cells[2]).toHaveTextContent('2024-12');
    });
  });
});