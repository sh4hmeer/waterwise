import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

// Mock the child components
jest.mock('../components/WaterQualityTable', () => () => <div data-testid="water-quality-table">Water Quality Table</div>);
jest.mock('../components/WasteWaterTable', () => () => <div data-testid="waste-water-table">Waste Water Table</div>);

describe('App component', () => {

  beforeEach(() => {
    render(<App />);
  });

  it('renders the title', () => {
    const titleElement = screen.getByText(
      /Watershed Quality and Industrial Discharge Dashboard/i
    );
    expect(titleElement).toBeInTheDocument();
  });

  it('renders the introductory text', () => {
    const introText = screen.getByText(/Maintaining safe and clean drinking water is an ever growing challenge/i);
    expect(introText).toBeInTheDocument();
  });

  it('renders the instruction text', () => {
    const instructionText = screen.getByText(/To get started, select a table to view using the buttons below./i);
    expect(instructionText).toBeInTheDocument();
  });

  it('renders both buttons', () => {
    const waterQualityButton = screen.getByRole('button', { name: /Water Quality/i });
    const wasteWaterButton = screen.getByRole('button', { name: /Waste Water/i });
    expect(waterQualityButton).toBeInTheDocument();
    expect(wasteWaterButton).toBeInTheDocument();
  });
  
  it('does not render any table initially', () => {
    const waterQualityTable = screen.queryByTestId('water-quality-table');
    const wasteWaterTable = screen.queryByTestId('waste-water-table');
    expect(waterQualityTable).not.toBeInTheDocument();
    expect(wasteWaterTable).not.toBeInTheDocument();
  });

  it('renders WaterQualityTable when Water Quality button is clicked', () => {
    const waterQualityButton = screen.getByRole('button', { name: /Water Quality/i });
    fireEvent.click(waterQualityButton);
    const waterQualityTable = screen.getByTestId('water-quality-table');
    expect(waterQualityTable).toBeInTheDocument();
  });

  it('renders WasteWaterTable when Waste Water button is clicked', () => {
    const wasteWaterButton = screen.getByRole('button', { name: /Waste Water/i });
    fireEvent.click(wasteWaterButton);
    const wasteWaterTable = screen.getByTestId('waste-water-table');
    expect(wasteWaterTable).toBeInTheDocument();
  });

  it('Removes the "To get started" text when a table is selected:', () => {
    const getStartedText = screen.getByTestId("to-get-started-text");
    const waterQualityButton = screen.getByRole('button', { name: /Water Quality/i });
    const wasteWaterButton = screen.getByRole('button', { name: /Waste Water/i });

    expect(getStartedText).toBeInTheDocument();
    fireEvent.click(waterQualityButton);
    expect(getStartedText).not.toBeInTheDocument();
    fireEvent.click(wasteWaterButton);
    expect(getStartedText).not.toBeInTheDocument();
  });

  it('switches between tables when buttons are clicked', () => {
    const waterQualityButton = screen.getByRole('button', { name: /Water Quality/i });
    const wasteWaterButton = screen.getByRole('button', { name: /Waste Water/i });

    fireEvent.click(waterQualityButton);
    expect(screen.getByTestId('water-quality-table')).toBeInTheDocument();
    expect(screen.queryByTestId('waste-water-table')).not.toBeInTheDocument();

    fireEvent.click(wasteWaterButton);
    expect(screen.queryByTestId('water-quality-table')).not.toBeInTheDocument();
    expect(screen.getByTestId('waste-water-table')).toBeInTheDocument();
  });
});
