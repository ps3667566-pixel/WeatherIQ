function SearchBar({
    city,
    setCity,
    handleInputChange,
    searchWeather,
    suggestions,
    selectCity,
  }) {
    return (
      <div className="search-box">
        <div className="autocomplete">
  
          <input
            type="text"
            placeholder="Search any city..."
            value={city}
            onChange={handleInputChange}
          />
  
          {suggestions.length > 0 && (
            <div className="suggestions">
              {suggestions.map((item, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => selectCity(item.name)}
                >
                  {item.name}, {item.country}
                </div>
              ))}
            </div>
          )}
  
        </div>
  
        <button onClick={searchWeather}>
          🔍 Search
        </button>
      </div>
    );
  }
  
  export default SearchBar;