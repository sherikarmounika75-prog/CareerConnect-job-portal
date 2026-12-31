
import React from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ value, onChange, onSubmit }) {

  return (
    <form className="search-box" onSubmit={onSubmit}>

      <FaSearch />

      <input
        type="text"
        placeholder="Job title, company or location..."
        value={value}
        onChange={onChange}
      />

      <button type="submit">
        Search Jobs
      </button>

    </form>
  );
}

export default SearchBar;
