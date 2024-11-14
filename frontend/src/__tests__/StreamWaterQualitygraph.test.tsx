import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { getStreamWaterData } from '../services/waterAPIService';
import StreamWaterPieChart from '../components/StreamWaterQualitygraph';


jest.mock('../services/waterAPIService');



const mockData = [
   {
     id: 1,
     station: 'Station A',
     parmDescription: 'Parameter 1',
     year: 2024,
     result: 10
   },
   {
     id: 2,
     station: 'Station A',
     parmDescription: 'Parameter 2',
     year: 2024,
     result: 20
   },
   {
     id: 3,
     station: 'Station B',
     parmDescription: 'Parameter 1',
     year: 2024,
     result: 30
   },
 ];
  jest.mock('recharts', () => {
   return {
     PieChart: (props: any) => <div data-testid='pie-chart' {...props} />,
     Pie: (props: any) => <div data-testid='pie' {...props} />,
     Cell: (props: any) => <div data-testid='cell' {...props} />,
     Tooltip: (props: any) => <div data-testid='tooltip' {...props} />,
     ResponsiveContainer: ({ children }: any) => (
       <div data-testid='responsive-container'>{children}</div>
     ),
   };
 });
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
     <label data-testid="mui-input-label" {...props}>
       {children}
     </label>
   ),
   Select: ({ children, value, onChange, ...props }: any) => (
     <select
       data-testid={props['data-testid']}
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
  describe('Stream Water Pie Chart', () => {
   beforeEach(() => {
     jest.clearAllMocks();
   });
    it('renders loading state initially', () => {
     (getStreamWaterData as jest.Mock).mockImplementation(() => new Promise(() => {}));
     render(<StreamWaterPieChart />);
     expect(screen.getByText('Loading...')).toBeInTheDocument();
   });
    it('renders error state when API call fails', async () => {
     (getStreamWaterData as jest.Mock).mockRejectedValue(new Error('API Error'));
     render(<StreamWaterPieChart />);
    
     await waitFor(() => {
       expect(screen.getByText(/An error occurred!/i)).toBeInTheDocument();
     });
   });
    it('renders chart components when data loads successfully', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
      await waitFor(() => {
       expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
       expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
       expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
       expect(screen.getByTestId('pie')).toBeInTheDocument();
       expect(screen.getByTestId('tooltip')).toBeInTheDocument();
     });
   });
    it('renders the correct title with selected station code and year', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
      await waitFor(() => {
       expect(screen.getByText(/Station Code:/)).toBeInTheDocument();
       expect(screen.getByText(/Year:/)).toBeInTheDocument();
     });
   });
    it('renders all select dropdowns with correct initial values', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
      await waitFor(() => {
       expect(screen.getByText(/Select Station/i)).toBeInTheDocument();
       
     });
   });
    it('renders MUI card components correctly', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
      await waitFor(() => {
       expect(screen.getByTestId('mui-card')).toBeInTheDocument();
       expect(screen.getByTestId('mui-card-content')).toBeInTheDocument();
       expect(screen.getAllByTestId('mui-form-control').length).toBe(1);
       expect(screen.getAllByTestId('mui-input-label').length).toBe(1);
     });
   });
    it('calls getStreamWaterData on component mount', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
    
     await waitFor(() => {
       expect(getStreamWaterData).toHaveBeenCalledTimes(1);
     });
   });
    it('renders custom tooltip component', async () => {
     (getStreamWaterData as jest.Mock).mockResolvedValue(mockData);
     render(<StreamWaterPieChart />);
      await waitFor(() => {
       expect(screen.getByTestId('tooltip')).toBeInTheDocument();
     });
   });
 });
