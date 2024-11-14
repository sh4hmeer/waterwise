import React from 'react';
import { render, screen } from '@testing-library/react';
import Graphs from '../components/Graphs';

// Mock the child components
jest.mock('../components/WaterQualityLineChart', () => {
    return function MockWaterQualityLineChart() {
        return <div data-testid="water-quality-chart">WaterQualityLineChart</div>;
    };
});

jest.mock('../components/WasteWaterLineChart', () => {
    return function MockWasteWaterLineChart() {
        return <div data-testid="waste-water-chart">WasteWaterLineChart</div>;
    };
});

describe('Graphs Component', () => {
    beforeEach(() => {
        render(<Graphs />);
    });

    it('renders both chart components', () => {
        expect(screen.getByTestId('water-quality-chart')).toBeInTheDocument();
        expect(screen.getByTestId('waste-water-chart')).toBeInTheDocument();
    });

    it('renders with correct CSS classes', () => {
        expect(document.querySelector('.graphs')).toBeInTheDocument();
        expect(document.querySelector('.wtrQualityChart')).toBeInTheDocument();
        expect(document.querySelector('.wastewtrChart')).toBeInTheDocument();
    });

    it('maintains correct component hierarchy', () => {
        const graphsContainer = document.querySelector('.graphs');
        expect(graphsContainer?.children.length).toBe(3);
        expect(graphsContainer?.children[0]).toHaveClass('wtrQualityChart');
        expect(graphsContainer?.children[1]).toHaveClass('wastewtrChart');
    });
});