import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import WaterQualityLineChart from '../components/WaterQualityLineChart';
import { getWasteWaterData } from '../services/waterAPIService';

jest.mock('../services/waterAPIService');

const mockData = [
  {
    sampleDate: '2024-01-01',
    worksName: 'BRUCE POWER INC. - DEVELOPMENT SERVICES A AND B',
    parameterName: 'AMMONIUM+AMMONIA, TOTAL   FILTER.REAC',
    value: 0.15,
    unitOfMeasure: 'mg/L'
  },
  {
    sampleDate: '2024-01-02',
    worksName: 'BRUCE POWER INC. - DEVELOPMENT SERVICES A AND B',
    parameterName: 'AMMONIUM+AMMONIA, TOTAL   FILTER.REAC',
    value: 0.18,
    unitOfMeasure: 'mg/L'
  },
  {
    sampleDate: '2024-01-03',
    worksName: 'OTHER FACILITY',  // Should be filtered out
    parameterName: 'AMMONIUM+AMMONIA, TOTAL   FILTER.REAC',
    value: 0.20,
    unitOfMeasure: 'mg/L'
  },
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

// Mock MUI components
jest.mock('@mui/material', () => ({
  Card: ({ children, ...props }: any) => (
    <div data-testid="mui-card" {...props}>
      {children}
    </div>
  ),
  CardContent: ({ children, ...props }: any) => (
    <div data-testid="mui-card-content" {...props}>
      {children}
    </div>
  ),
}));

describe('WaterQualityLineChart', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue([]);
    render(<WaterQualityLineChart />);
    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  it('displays error message if data fetch fails', async () => {
    (getWasteWaterData as jest.Mock).mockRejectedValue(
      new Error('Failed to fetch data')
    );
    render(<WaterQualityLineChart />);
    await waitFor(() =>
      expect(screen.getByText(/an error occured/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/failed to fetch data/i)).toBeInTheDocument();
  });

  it('renders custom tooltip component', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WaterQualityLineChart />);

    await waitFor(() => {
      expect(screen.getByTestId('tooltip')).toBeInTheDocument();
    });
  });
});