import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import WaterQualityTable from '../components/WaterQualityTable';
import WasteWaterTable from '../components/WasteWaterTable';

test('fetches and displays water quality data', async () => {
  render(<WaterQualityTable />); // Render the WaterQualityTable component

  // Check if the loading state is displayed initially
  expect(screen.getByText(/Loading/i)).toBeInTheDocument();

  // Wait for the water quality data to appear
  await waitFor(() => {
    expect(screen.getByText(/Water Quality Table/i)).toBeInTheDocument();
    expect(screen.getByText(/test lake 1/i)).toBeInTheDocument();
    expect(screen.getByText(/test lake 2/i)).toBeInTheDocument();
  });
});

test('fetches and displays wastewater data', async () => {
  render(<WasteWaterTable />); // Render the WasteWaterTable component

  expect(screen.getByText(/Loading/i)).toBeInTheDocument();

  // Wait for the wastewater data to appear
  await waitFor(() => {
    expect(screen.getByText(/Waste Water Table/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Work 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Work 2/i)).toBeInTheDocument();
  });
});
