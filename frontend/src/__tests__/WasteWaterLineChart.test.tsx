import React from 'react';
import { act, findByTestId, findByText, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { getWasteWaterData } from '../services/waterAPIService';
import WasteWaterLineChart from '../components/WasteWaterLineChart';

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
    worksName: 'OTHER FACILITY',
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
  FormControl: ({ children, ...props }: any) => (
    <div data-testid="mui-form-control" {...props}>
      {children}
    </div>
  ),
  InputLabel: ({ children, ...props }: any) => (
    <div data-testid="mui-input-label" {...props}>
      {children}
    </div>
  ),
  Select: ({ children, value, onChange, ...props }: any) => (
    <select 
      data-testid={props['data-testId']} 
      value={value} 
      onChange={onChange}
      {...props}
    >
      {children}
    </select>
  ),
  MenuItem: ({ children, value, ...props }: any) => (
    <option value={value} {...props}>
      {children}
    </option>
  ),
}));

describe('Waste Water Line Chart', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (getWasteWaterData as jest.Mock).mockImplementation(() => new Promise(() => {}));
    render(<WasteWaterLineChart />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders error state when API call fails', async () => {
    (getWasteWaterData as jest.Mock).mockRejectedValue(new Error('API Error'));
    render(<WasteWaterLineChart />);
    
    await waitFor(() => {
      expect(screen.getByText(/An error occured!/i)).toBeInTheDocument();
    });
  });

  it('renders chart components when data loads successfully', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      expect(screen.getByTestId('line-chart')).toBeInTheDocument();
      expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
      expect(screen.getByTestId('line')).toBeInTheDocument();
      expect(screen.getByTestId('x-axis')).toBeInTheDocument();
      expect(screen.getByTestId('y-axis')).toBeInTheDocument();
      expect(screen.getByTestId('grid')).toBeInTheDocument();
      expect(screen.getByTestId('tooltip')).toBeInTheDocument();
      expect(screen.getByTestId('legend')).toBeInTheDocument();
    });
  });

  it('updates available parameters and component types when work name changes', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      const workSelect = screen.getByTestId('work-select');
      fireEvent.change(workSelect, { target: { value: 'OTHER FACILITY' } });
      expect(screen.getByTestId('parameter-select')).toBeInTheDocument();
      expect(screen.getByTestId('component-type-select')).toBeInTheDocument();
    });
  });

  it('renders the correct title with selected work name and parameter', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      const expectedTitle = 'BRUCE POWER INC. - DEVELOPMENT SERVICES A AND B';
      expect(screen.getByText(expectedTitle)).toBeInTheDocument();
    });
  });

  it('renders all select dropdowns with correct initial values', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.getByTestId('work-select')).toBeInTheDocument();
      expect(screen.getByTestId('parameter-select')).toBeInTheDocument();
      expect(screen.getByTestId('component-type-select')).toBeInTheDocument();
    });
  });

  it('renders MUI card components correctly', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.getByTestId('mui-card')).toBeInTheDocument();
      expect(screen.getByTestId('mui-card-content')).toBeInTheDocument();
      expect(screen.getAllByTestId('mui-form-control').length).toBe(3);
      expect(screen.getAllByTestId('mui-input-label').length).toBe(3);
    });
  });

  it('calls getWasteWaterData on component mount', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);
    
    await waitFor(() => {
      expect(getWasteWaterData).toHaveBeenCalledTimes(1);
    });
  });

  it('renders custom tooltip component', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.getByTestId('tooltip')).toBeInTheDocument();
    });
  });

  it('renders custom tooltip component', async () => {
    (getWasteWaterData as jest.Mock).mockResolvedValue(mockData);
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.getByTestId('tooltip')).toBeInTheDocument();
    });
  });

  it('handles error state when API call fails', async () => {
    (getWasteWaterData as jest.Mock).mockRejectedValue(new Error('API Error'));
    render(<WasteWaterLineChart />);

    await waitFor(() => {
      expect(screen.getByText(/An error occured!/i)).toBeInTheDocument();
    });
  });
});
