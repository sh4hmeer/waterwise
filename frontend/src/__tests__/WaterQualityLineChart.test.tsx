import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import LineChartComponent from '../components/WaterQualityLineChart';
import { getWaterQualityData } from '../services/waterAPIService';

jest.mock('../services/waterAPIService');

const mockData = [
  { sampleDate: '2024-01-01', ph: 7.5, lakeName: 'Blue Chalk Lake' },
  { sampleDate: '2024-01-02', ph: 6.8, lakeName: 'Blue Chalk Lake' },
  { sampleDate: '2024-01-03', ph: 7.2, lakeName: 'Green Lake' },
  { sampleDate: '2024-01-04', ph: 7.1, lakeName: 'Green Lake' },
  { sampleDate: '2024-01-05', ph: 7.3, lakeName: 'Red Lake' },
  { sampleDate: '2024-01-06', ph: 7.7, lakeName: 'Red Lake' },
  { sampleDate: '2024-01-07', ph: 7.6, lakeName: 'Red Lake' },
  { sampleDate: '2024-01-08', ph: 7.4, lakeName: 'Red Lake' },
];

jest.mock('recharts', () => {
  return {
    LineChart: (props: any) => <div data-testid='line-chart' {...props} />,
    Line: (props: any) => <div data-testid='line' {...props} />,
    XAxis: (props: any) => <div data-testid='x-axis' {...props} />,
    YAxis: (props: any) => <div data-testid='y-axis' {...props} />,
    CartesianGrid: (props: any) => <div data-testid='grid' {...props} />,
    Tooltip: (props: any) => <div data-testid='tooltip' {...props} />,
    Legend: (props: any) => <div data-testid='legend' {...props} />,
    ResponsiveContainer: ({ children }: any) => (
      <div data-testid='responsive-container'>{children}</div>
    ),
  };
});

describe('LineChartComponent', () => {
  it('renders loading state initially', () => {
    // Mock the water quality data service to delay resolution
    (getWaterQualityData as jest.Mock).mockResolvedValue([]);

    render(<LineChartComponent />);

    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  it('displays error message if data fetch fails', async () => {
    // Mock the water quality data service to reject
    (getWaterQualityData as jest.Mock).mockRejectedValue(
      new Error('Failed to fetch data')
    );

    render(<LineChartComponent />);

    await waitFor(() =>
      expect(screen.getByText(/an error occured/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/failed to fetch data/i)).toBeInTheDocument();
  });

  it('renders the line chart with filtered data when data is successfully fetched', async () => {
    // Mock the water quality data service to resolve with mock data
    (getWaterQualityData as jest.Mock).mockResolvedValue(mockData);

    render(<LineChartComponent />);

    // Check that the loading text disappears
    await waitFor(() =>
      expect(screen.queryByText(/loading.../i)).not.toBeInTheDocument()
    );

    // Check that the chart title is displayed
    expect(
      screen.getByText('Blue Chalk Lake pH Levels')
    ).toBeInTheDocument();

    // Check for the existence of the mocked chart components
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('x-axis')).toBeInTheDocument();
    expect(screen.getByTestId('y-axis')).toBeInTheDocument();
  });

  it('handles empty data array gracefully', async () => {
    (getWaterQualityData as jest.Mock).mockResolvedValue([]);
    
    render(<LineChartComponent />);
    
    await waitFor(() => {
      expect(screen.queryByText(/loading.../i)).not.toBeInTheDocument();
    });

    const selectElement = screen.getByTestId('lake-select');
    expect(selectElement).toBeInTheDocument();
    expect(screen.queryAllByRole('combobox')).toHaveLength(1);
  });
});
