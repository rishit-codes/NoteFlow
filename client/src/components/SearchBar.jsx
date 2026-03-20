import React, { useState, useCallback, useEffect } from 'react';
import '../styles/searchbar.css';

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('');

  // Debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(inputValue);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue, onSearch]);

  const handleClear = () => {
    setInputValue('');
  };

  return (
    <div className="search-container">
      <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input 
        type="text" 
        className="search-input" 
        placeholder="Search notes…" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      {inputValue && (
        <button className="clear-search-btn" onClick={handleClear} aria-label="Clear search">
          &times;
        </button>
      )}
    </div>
  );
}

export default SearchBar;
