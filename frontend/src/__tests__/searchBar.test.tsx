import React from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  const searchQuery = jest.fn();
  const onQueryChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders the component successfully', () => {
    render(
        <SearchBar
          searchQuery={searchQuery}
          onQueryChange={onQueryChange}
        />
      );
      const searchComp = screen.getByPlaceholderText('Search Work Name');
      expect(searchComp).toBeInTheDocument();
  });

  it('renders the search icon', () => {
    render(
      <SearchBar
        searchQuery={searchQuery}
        onQueryChange={onQueryChange}
      />
    );
    const searchIcon = screen.getByTestId('search-work-name').querySelector('svg');
    expect(searchIcon).toBeInTheDocument();
  });

  it('calls onQueryChange when typing in the search field', () => {
    render(
      <SearchBar
        searchQuery=""
        onQueryChange={onQueryChange}
      />
    );
    const searchInput = screen.getByPlaceholderText('Search Work Name');
    fireEvent.change(searchInput, { target: { value: 'New query' } });
    expect(onQueryChange).toHaveBeenCalledTimes(1);
    expect(onQueryChange).toHaveBeenCalledWith(expect.any(Object));
  });
});
