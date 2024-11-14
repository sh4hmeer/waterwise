import React, { ReactChild } from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';

// Wrapper component to provide router context
const renderWithRouter = (component: ReactChild) => {
    return render(
        <BrowserRouter>
            {component}
        </BrowserRouter>
    );
};

describe('Navbar Component', () => {
    beforeEach(() => {
        renderWithRouter(<Navbar />);
    });

    it('renders the WaterWise title', () => {
        expect(screen.getByText('Water')).toBeInTheDocument();
        expect(screen.getByText('Wise')).toBeInTheDocument();
    });

    it('renders all navigation links', () => {
        const links = [
            'Home',
            'WaterQuality Table',
            'WasteWater Table',
            'Graphs'
        ];

        links.forEach(linkText => {
            expect(screen.getByText(linkText)).toBeInTheDocument();
        });
    });

    it('navigation links have correct href attributes', () => {
        const linkPairs = [
            { text: 'Home', path: '/' },
            { text: 'WaterQuality Table', path: '/WaterQuality' },
            { text: 'WasteWater Table', path: '/WasteWater' },
            { text: 'Graphs', path: '/Graph' }
        ];

        linkPairs.forEach(({ text, path }) => {
            const link = screen.getByText(text);
            expect(link).toHaveAttribute('href', path);
        });
    });

    it('renders within the correct HTML structure', () => {
        expect(screen.getByRole('navigation')).toBeInTheDocument();
        expect(document.querySelector('.Navbar')).toBeInTheDocument();
        expect(document.querySelector('.Nav')).toBeInTheDocument();
        expect(document.querySelector('.NavElements')).toBeInTheDocument();
    });
});
