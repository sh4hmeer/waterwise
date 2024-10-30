import React from 'react';
import { render, screen, fireEvent, waitFor, act, within } from '@testing-library/react';
import WaterQualityTable from '../components/WaterQualityTable';
import { getWaterQualityData } from '../services/waterAPIService';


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
  describe('Water Quality paganation', () => {
    it('can update the paganation for the table', async () => {
      const mockData = Array.from({ length: 25 }, (_, index) => ({
        id: 1 + index,
        lakeName: "Blue Chalk Lake",
        sampleDate: "2016-05-02",
        ph: 6.39,
        conductance: 22.1,
        alkalinity: 5.61,
        chloride: 0.27,
      }));
 
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(mockData);
      await act(async () => {
        render(<WaterQualityTable />);
      });

     // Default should be 25 rows per page
     const table = screen.getByTestId('water-quality-table');
     const rows = within(table).getAllByRole('row');

     // Add 1 to account for header row
     expect(rows.length).toBe(mockData.length + 1);

     // Change rows per page to 50
     const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
     fireEvent.mouseDown(rowsPerPageSelect);
     const option25 = screen.getByRole('option', { name: '50' });
     fireEvent.click(option25);

     const updatedRows = within(table).getAllByRole('row');
     expect(updatedRows.length).toBe((mockData.length + 1));
    });
    it('can update the paganation for the table', async () => {
      const mockData = Array.from({ length: 25 }, (_, index) => ({
        id: 1 + index,
        lakeName: "Blue Chalk Lake",
        sampleDate: "2016-05-02",
        ph: 6.39,
        conductance: 22.1,
        alkalinity: 5.61,
        chloride: 0.27,
      }));
 
      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(mockData);
      await act(async () => {
        render(<WaterQualityTable />);
      });

     // Default should be 25 rows per page
     const table = screen.getByTestId('water-quality-table');
     const rows = within(table).getAllByRole('row');

     // Add 1 to account for header row
     expect(rows.length).toBe(mockData.length + 1);

     // Change rows per page to 50
     const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
     fireEvent.mouseDown(rowsPerPageSelect);
     const option25 = screen.getByRole('option', { name: '50' });
     fireEvent.click(option25);

     const updatedRows = within(table).getAllByRole('row');
     expect(updatedRows.length).toBe((mockData.length + 1));
    });

    it('pagination controls update page correctly', async () => {
      const largerMockData = Array(30).fill(null).map((_, index) => ({
        id: String(index),
        lakeName: `Lake ${index}`,
        sampleDate: `2024-01-${String(index + 1).padStart(2, '0')}`,
        ph: 7.0 + (index * 0.1),
        conductance: 120 + index,
        alkalinity: 45 + index,
        chloride: 10 + index
      }));

      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(largerMockData);

      await act(async () => {
        render(<WaterQualityTable />);
      });

      // Set rows per page to 25
      const rowsPerPageSelect = screen.getByLabelText('Rows per page:');
      fireEvent.mouseDown(rowsPerPageSelect);
      const option25 = screen.getByRole('option', { name: '25' });
      fireEvent.click(option25);

      // Check initial page
      let table = screen.getByTestId('water-quality-table');
      let rows = within(table).getAllByRole('row');
      expect(rows.length).toBe(26); // 25 data rows + 1 header row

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
          id: 1,
          lakeName: "Lake Alpha",
          sampleDate: "2016-01-01",
          ph: 6,
          conductance: 22.1,
          alkalinity: 5.61,
          chloride: 0.27,
        },
        {
          id: 2,
          lakeName: "Lake Beta",
          sampleDate: "2016-02-02",
          ph: 6.1,
          conductance: 22.2,
          alkalinity: 5.63,
          chloride: 0.28,
        },
        {
          id: 3,
          lakeName: "Lake Charlie",
          sampleDate: "2017-01-01",
          ph: 5,
          conductance: 0,
          alkalinity: 0.61,
          chloride: 0.27,
        },
        {
          id: 4,
          lakeName: "Lake Delta",
          sampleDate: "2017-02-02",
          ph: 60,
          conductance: 232.1,
          alkalinity: 532.61,
          chloride: 120.27,
        },
      ];

      (getWaterQualityData as jest.Mock).mockResolvedValueOnce(mockData);
    })

    it('sorts numeric columns correctly', async () => {
      await act(async () => {
        render(<WaterQualityTable />);
      });

      const phHeader = screen.getByText('pH');
      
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
        render(<WaterQualityTable />);
      });

      const dateHeader = screen.getByText('Sample Date');
      
      //ascending sort
      fireEvent.click(dateHeader);
      let cells = screen.getAllByRole('cell');
      expect(cells[1]).toHaveTextContent('2016-01-01');
      
      //descending sort
      fireEvent.click(dateHeader);
      cells = screen.getAllByRole('cell');
      expect(cells[1]).toHaveTextContent('2017-02-02');
    });
  });
 
});
