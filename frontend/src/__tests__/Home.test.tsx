import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../components/Home';

// Mock the child components
jest.mock('../components/WaterQualityTable', () => () => <div data-testid="water-quality-table">Water Quality Table</div>);
jest.mock('../components/WasteWaterTable', () => () => <div data-testid="waste-water-table">Waste Water Table</div>);
jest.mock('../components/WaterQualityLineChart', () => () => <div data-testid="water-quality-line-chart">Waste Water Chart</div>);
jest.mock('../components/WasteWaterLineChart', () => () => <div data-testid="waste-water-line-chart">Waste Water Chart</div>);

describe('App component', () => {

  beforeEach(() => {
    render(<Home />);
  });

  it('renders the title', () => {
    const titleElement = screen.getByText(/Watershed Quality and Industrial Discharge Dashboard/i
    );
    expect(titleElement).toBeInTheDocument();
  });

  it('renders the introductory text', () => {
    const introText = screen.getByText((content) => 
      content.includes("Maintaining safe and clean drinking water is an ever-growing challenge.")
    );
    expect(introText).toBeInTheDocument();
   
  });

  // it('renders the instruction text', () => {
    
  //   const instructionText = screen.getByText((content) => 
  //     content.includes("To get started, select one of the following graphs or tables to view!")
  //   );

  //   expect(instructionText).toBeInTheDocument();
  // });

  // it('renders both buttons', () => {
  //   const waterQualityButton = screen.getAllByRole('button', { name: /Water Quality/i });
  //   const wasteWaterButton = screen.getAllByRole('button', { name: /Waste Water/i });
  //   const waterQualityChartButton = screen.getAllByRole('button', { name: /Water Quality Chart/i });
  //   const wasteWaterChartButton = screen.getAllByRole('button', { name: /Waste Water Chart/i });
  //   expect(waterQualityButton[0]).toBeInTheDocument();
  //   expect(wasteWaterButton[0]).toBeInTheDocument();
  //   expect(waterQualityChartButton[0]).toBeInTheDocument();
  //   expect(wasteWaterChartButton[0]).toBeInTheDocument();
  // });
  
  // it('does not render any table initially', () => {
  //   const waterQualityTable = screen.queryByTestId('water-quality-table');
  //   const wasteWaterTable = screen.queryByTestId('waste-water-table');
  //   expect(waterQualityTable).not.toBeInTheDocument();
  //   expect(wasteWaterTable).not.toBeInTheDocument();
  // });

  // it('renders WaterQualityTable when Water Quality button is clicked', () => {
  //   const waterQualityButton = screen.getAllByRole('button', { name: /Water Quality/i });
  //   fireEvent.click(waterQualityButton[0]);
  //   const waterQualityTable = screen.getByTestId('water-quality-table');
  //   expect(waterQualityTable).toBeInTheDocument();
  // });

  // it('renders WasteWaterTable when Waste Water button is clicked', () => {
  //   const wasteWaterButton = screen.getAllByRole('button', { name: /Waste Water/i });
  //   fireEvent.click(wasteWaterButton[0]);
  //   const wasteWaterTable = screen.getByTestId('waste-water-table');
  //   expect(wasteWaterTable).toBeInTheDocument();
  // });

  // it('Removes the "To get started" text when a table is selected:', () => {
  //   const getStartedText = screen.getByTestId("to-get-started-text");
  //   const waterQualityButton = screen.getAllByRole('button', { name: /Water Quality/i });
  //   const wasteWaterButton = screen.getAllByRole('button', { name: /Waste Water/i });

  //   expect(getStartedText).toBeInTheDocument();
  //   fireEvent.click(waterQualityButton[0]);
  //   expect(getStartedText).not.toBeInTheDocument();
  //   fireEvent.click(wasteWaterButton[0]);
  //   expect(getStartedText).not.toBeInTheDocument();
  // });

  // it('switches between tables when buttons are clicked', () => {
  //   const waterQualityButton = screen.getAllByRole('button', { name: /Water Quality/i });
  //   const wasteWaterButton = screen.getAllByRole('button', { name: /Waste Water/i });

  //   fireEvent.click(waterQualityButton[0]);
  //   expect(screen.getByTestId('water-quality-table')).toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-line-chart')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-line-chart')).not.toBeInTheDocument();


  //   fireEvent.click(wasteWaterButton[0]);
  //   expect(screen.getByTestId('waste-water-table')).toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-line-chart')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-line-chart')).not.toBeInTheDocument();

  //   fireEvent.click(waterQualityButton[1]);
  //   expect(screen.queryByTestId('water-quality-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-line-chart')).toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-line-chart')).not.toBeInTheDocument();

  //   fireEvent.click(wasteWaterButton[1]);
  //   expect(screen.queryByTestId('waste-water-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-table')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('water-quality-line-chart')).not.toBeInTheDocument();
  //   expect(screen.queryByTestId('waste-water-line-chart')).toBeInTheDocument();
  // });
});
