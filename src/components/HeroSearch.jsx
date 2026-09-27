import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Cpu, Search, FileText, X, MapPin, Building2, ChevronDown, ArrowRight, Compass, ShieldCheck, GitBranch, CheckSquare } from 'lucide-react';
import { CivicSuggestionService } from '../services/civicSuggestionService.js';

export default function HeroSearch({ onSearch, aiMode = 'reference_verified' }) {
  const [taskQuery, setTaskQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('Mumbai, Maharashtra');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setSelectedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setTaskQuery(val);
    if (val.trim().length > 0) {
      const matches = CivicSuggestionService.getSuggestions(val, 7);
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    if (!suggestion) return;
    setTaskQuery(suggestion.title);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    setSuggestions([]);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) {
      if (e.key === 'Enter') {
        handleSubmit(e);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        handleSelectSuggestion(suggestions[selectedIndex]);
      } else {
        handleSubmit(e);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setShowSuggestions(false);
    setSelectedIndex(-1);

    if (!taskQuery.trim()) return;
    onSearch(taskQuery.trim(), selectedLocation);
  };

  const handleChipClick = (query) => {
    setTaskQuery(query);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onSearch(query, selectedLocation);
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-background-pattern"></div>
      <div className="container hero-container">
        
        {/* Hero Header Content */}
        <div className="hero-badge-wrap">
          <span className="badge badge-emerald">
            <Sparkles size={14} className="badge-icon" />
            Real Government Procedure Visualizer
          </span>
          <span className="badge badge-blue" id="aiModeIndicatorBadge">
            <Cpu size={14} className="badge-icon" />
            Mode: {aiMode === 'gemini_live' ? 'Live Gemini AI' : 'Verified Source Engine'}
          </span>
        </div>

        <h1 className="hero-title" id="mainHeading">
          Navigate Government <br className="title-break" />
          <span className="gradient-text">Procedures Easily</span>
        </h1>

        <p className="hero-subtitle">
          Enter any municipal or public service in natural language. CivicPath discovers official government sources (.gov.in), extracts actual requirements, identifies dependencies, and builds your visual roadmap.
        </p>

        {/* Main Civic Task Finder Box */}
        <div className="search-card" id="searchCard">
          <form className="search-form" id="civicTaskForm" onSubmit={handleSubmit}>
            <div className="search-form-grid">
              
              {/* Task Query Input (Free Natural Language with Dynamic Autocomplete) */}
              <div className="form-group form-group-query">
                <label htmlFor="taskInput" className="form-label">
                  <Search size={14} className="label-icon" />
                  Tell us what you need to do (in plain English)
                </label>
                <div className="input-wrapper" ref={wrapperRef}>
                  <FileText size={16} className="input-icon" />
                  <input
                    ref={inputRef}
                    type="text"
                    id="taskInput"
                    className="form-control"
                    placeholder="Example: I want to register a small business in Mumbai"
                    autoComplete="off"
                    value={taskQuery}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                      if (taskQuery.trim().length > 0 && suggestions.length > 0) {
                        setShowSuggestions(true);
                      }
                    }}
                    required
                  />
                  {taskQuery.trim().length > 0 && (
                    <button
                      type="button"
                      className="input-clear-btn"
                      id="clearInputBtn"
                      title="Clear input"
                      style={{ display: 'flex' }}
                      onClick={() => {
                        setTaskQuery('');
                        setSuggestions([]);
                        setShowSuggestions(false);
                        setSelectedIndex(-1);
                      }}
                    >
                      <X size={14} />
                    </button>
                  )}

                  {/* Dynamic Suggestions Dropdown */}
                  {showSuggestions && suggestions.length > 0 && (
                    <ul
                      className="search-suggestions-dropdown"
                      id="searchSuggestionsDropdown"
                      role="listbox"
                      aria-label="Civic service suggestions"
                    >
                      {suggestions.map((item, idx) => (
                        <li
                          key={item.id || idx}
                          id={`suggestion-item-${idx}`}
                          role="option"
                          aria-selected={selectedIndex === idx}
                          className={`suggestion-item ${selectedIndex === idx ? 'active' : ''}`}
                          onMouseDown={(e) => {
                            e.preventDefault(); // Prevent blur before selection
                            e.stopPropagation();
                            handleSelectSuggestion(item);
                          }}
                          onMouseEnter={() => setSelectedIndex(idx)}
                        >
                          <div className="suggestion-main">
                            <span className="suggestion-title">{item.title}</span>
                            {item.description && (
                              <span className="suggestion-description">{item.description}</span>
                            )}
                          </div>
                          {item.category && (
                            <span className="suggestion-category-badge">{item.category}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Location Selector (Auto-extracted or Manual) */}
              <div className="form-group form-group-location">
                <label htmlFor="locationSelect" className="form-label">
                  <MapPin size={14} className="label-icon" />
                  Location / Jurisdiction
                </label>
                <div className="select-wrapper">
                  <Building2 size={16} className="input-icon" />
                  <select
                    id="locationSelect"
                    className="form-select"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                  >
                    <option value="Auto-detect from query">🔍 Auto-detect from query</option>
                    <option value="Mumbai, Maharashtra">Mumbai, Maharashtra (BMC)</option>
                    <option value="Pune, Maharashtra">Pune, Maharashtra (PMC)</option>
                    <option value="Delhi">Delhi (MCD / NDMC)</option>
                    <option value="Bengaluru, Karnataka">Bengaluru, Karnataka (BBMP)</option>
                    <option value="Other">Other City / District</option>
                  </select>
                  <ChevronDown size={16} className="select-chevron" />
                </div>
              </div>

              {/* Submit Button */}
              <div className="form-group form-group-submit">
                <label className="form-label form-label-hidden">Action</label>
                <button type="submit" className="btn btn-primary btn-search" id="findPathBtn">
                  <span>Find My Path</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Quick Suggestion Chips (Free Queries) */}
            <div className="search-chips-wrap">
              <span className="chips-label"><Compass size={14} /> Example queries:</span>
              <div className="chips-list">
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I want to register a small business in Mumbai')}
                >
                  🏢 Register a small business in Mumbai
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I need a birth certificate in Pune')}
                >
                  👶 Need a birth certificate in Pune
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I want to apply for a water connection in Mumbai')}
                >
                  💧 Apply for a water connection
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I want to renew my driving licence in Delhi')}
                >
                  🚗 Renew driving licence in Delhi
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I need building permission in Mumbai')}
                >
                  🏗️ Building permission in Mumbai
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleChipClick('I want to pay property tax in Bengaluru')}
                >
                  🏠 Pay property tax in Bengaluru
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Key Value Stats Under Hero */}
        <div className="hero-stats">
          <div className="stat-item">
            <ShieldCheck size={18} className="stat-icon" />
            <span><strong>Authoritative Sources Only</strong> (.gov.in &amp; Municipal Portals)</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <GitBranch size={18} className="stat-icon" />
            <span><strong>Automated Dependencies</strong> &amp; Variable Steps</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <CheckSquare size={18} className="stat-icon" />
            <span><strong>Interactive Progress</strong> Checklists</span>
          </div>
        </div>

      </div>
    </section>
  );
}
