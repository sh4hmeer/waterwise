import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App component', () => {
  it('renders the title', () => {
    render(<App />);

    // Check if the title text is in the document
    const titleElement = screen.getByText(
      /Watershed Quality and Industrial Discharge Dashboard/i
    );

    expect(titleElement).toBeInTheDocument();
  });
});
