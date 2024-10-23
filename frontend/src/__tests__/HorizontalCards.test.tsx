import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import HorizontalCards from '../components/HorizontalCards';
import { getWaterQualityData } from '../services/waterAPIService';
import { calculateAverages } from '../utils/calculateAverages';

// Mock the waterAPIService and calculateAverages functions
jest.mock('../services/waterAPIService');
jest.mock('../utils/calculateAverages');

const mockData = [
  { pH: 7.5, conductance: 150, ammoniumAmmonia: 0.1, chloride: 10 },
  { pH: 6.8, conductance: 160, ammoniumAmmonia: 0.15, chloride: 12 },
];

const mockAverages = {
  averagePh: 7.15,
  averageConductance: 155,
  averageAmmoniumAmmonia: 0.125,
  averageChloride: 11,
};

describe('HorizontalCards', () => {
  it('renders loading state initially', () => {
    (getWaterQualityData as jest.Mock).mockResolvedValue([]);

    render(<HorizontalCards />);

    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  it('displays error message if data fetch fails', async () => {
    // Mock the water quality data service to reject
    (getWaterQualityData as jest.Mock).mockRejectedValue(
      new Error('Failed to fetch data')
    );

    render(<HorizontalCards />);

    await waitFor(() =>
      expect(screen.getByText(/an error occured/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/failed to fetch data/i)).toBeInTheDocument();
  });

  it('renders averages when data is successfully fetched', async () => {
    (getWaterQualityData as jest.Mock).mockResolvedValue(mockData);
    (calculateAverages as jest.Mock).mockReturnValue(mockAverages);

    render(<HorizontalCards />);

    await waitFor(() =>
      expect(screen.queryByText(/loading.../i)).not.toBeInTheDocument()
    );

    // Check that the averages are displayed correctly
    expect(screen.getByText('Average pH')).toBeInTheDocument();
    expect(
      screen.getByText(mockAverages.averagePh.toFixed(2))
    ).toBeInTheDocument();

    expect(screen.getByText('Average Conductance')).toBeInTheDocument();
    expect(
      screen.getByText(mockAverages.averageConductance.toFixed(2))
    ).toBeInTheDocument();

    expect(screen.getByText('Average AmmoniumAmmonia')).toBeInTheDocument();
    expect(
      screen.getByText(mockAverages.averageAmmoniumAmmonia.toFixed(2))
    ).toBeInTheDocument();

    expect(screen.getByText('Average Chloride')).toBeInTheDocument();
    expect(
      screen.getByText(mockAverages.averageChloride.toFixed(2))
    ).toBeInTheDocument();
  });
});
