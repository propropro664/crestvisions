'use client';
import { useState } from 'react';

export default function Search({ onSearchChange }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  return (
    <div className="single-sidebar">
      <h2 className="sidebar-title">Search</h2>
      <form action="#" className="sidebar-search position-relative">
        <input
          className="w-100"
          type="search"
          placeholder="Search"
          value={searchTerm}
          onChange={handleInputChange}
        />
        <button className="border-0 position-absolute top-50 translate-middle-y" type="submit">
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M13.5938 6.5C13.5938 7.9375 13.125 9.28125 12.3438 10.3438L16.2812 14.3125C16.6875 14.6875 16.6875 15.3438 16.2812 15.7188C15.9062 16.125 15.25 16.125 14.875 15.7188L10.9062 11.75C9.84375 12.5625 8.5 13 7.09375 13C3.5 13 0.59375 10.0938 0.59375 6.5C0.59375 2.9375 3.5 0 7.09375 0C10.6562 0 13.5938 2.9375 13.5938 6.5ZM7.09375 11C9.5625 11 11.5938 9 11.5938 6.5C11.5938 4.03125 9.5625 2 7.09375 2C4.59375 2 2.59375 4.03125 2.59375 6.5C2.59375 9 4.59375 11 7.09375 11Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </form>
    </div>
  );
}
