import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles, Filter, AlertCircle } from 'lucide-react';
import taskService from '../services/taskService';
import TaskCard from '../components/tasks/TaskCard';
import TaskFilters from '../components/tasks/TaskFilters';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useMunicipality } from '../context/MunicipalityContext';

export default function TaskSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialMun = searchParams.get('municipality') || 'ALL';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('ALL');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedMunicipality, changeMunicipality } = useMunicipality();

  // Categories extracted dynamically
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (initialMun && initialMun !== selectedMunicipality) {
      changeMunicipality(initialMun);
    }
  }, [initialMun]);

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      try {
        const results = await taskService.searchTasks(query, selectedMunicipality);
        setTasks(results);

        // Extract categories
        const cats = Array.from(new Set(results.map((t) => t.category).filter(Boolean)));
        setCategories(cats);
      } catch (err) {
        console.error('Search error', err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchTasks();
    }, 150);

    return () => clearTimeout(timer);
  }, [query, selectedMunicipality]);

  const handleQueryChange = (newQ) => {
    setQuery(newQ);
    setSearchParams((prev) => {
      if (newQ) prev.set('q', newQ);
      else prev.delete('q');
      return prev;
    });
  };

  const handleMunicipalityChange = (code) => {
    changeMunicipality(code);
    setSearchParams((prev) => {
      if (code && code !== 'ALL') prev.set('municipality', code);
      else prev.delete('municipality');
      return prev;
    });
  };

  const filteredTasks = category === 'ALL'
    ? tasks
    : tasks.filter((t) => t.category === category);

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '680px', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Statutory Procedure Directory
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          Explore Municipal Roadmaps
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Search any citizen service across Pune (PMC), Mumbai (BMC), PCMC, or Maharashtra Statewide portals.
        </p>
      </div>

      {/* Filter Component */}
      <TaskFilters
        searchQuery={query}
        onSearchChange={handleQueryChange}
        selectedMunicipality={selectedMunicipality}
        onMunicipalityChange={handleMunicipalityChange}
        selectedCategory={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      {/* Results Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
        <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          Showing <strong>{filteredTasks.length}</strong> {filteredTasks.length === 1 ? 'result' : 'results'}
          {selectedMunicipality !== 'ALL' && ` in ${selectedMunicipality}`}
          {query && ` matching "${query}"`}
        </span>
      </div>

      {/* Loading & Grid */}
      {loading ? (
        <LoadingSpinner message="Searching verified statutory roadmaps..." />
      ) : filteredTasks.length > 0 ? (
        <div className="grid-3">
          {filteredTasks.map((task, idx) => (
            <TaskCard key={task._id} task={task} index={idx} />
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center' }}>
          <AlertCircle size={36} color="var(--primary-600)" style={{ margin: '0 auto 0.75rem' }} />
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>No direct procedures matched your query</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 1.25rem' }}>
            Try searching for common terms like "birth", "gumasta", "shop act", "passport", or clear the municipality filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              changeMunicipality('ALL');
              setCategory('ALL');
            }}
            className="btn btn-primary btn-sm"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
