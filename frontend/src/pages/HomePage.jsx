import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  GitFork, 
  Compass, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Building2, 
  Clock, 
  IndianRupee, 
  FileCheck2,
  Users,
  Award
} from 'lucide-react';
import taskService from '../services/taskService';
import TaskCard from '../components/tasks/TaskCard';
import { useMunicipality } from '../context/MunicipalityContext';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [tasks, setTasks] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedMunicipality, changeMunicipality } = useMunicipality();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const [munData, taskData] = await Promise.all([
          taskService.getMunicipalities(),
          taskService.searchTasks('', 'ALL'),
        ]);
        setMunicipalities(munData);
        setTasks(taskData.slice(0, 6));
      } catch (err) {
        console.error('Home load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tasks?q=${encodeURIComponent(searchQuery.trim())}&municipality=${selectedMunicipality}`);
    } else {
      navigate(`/tasks?municipality=${selectedMunicipality}`);
    }
  };

  const handleSuggestionClick = (query) => {
    navigate(`/tasks?q=${encodeURIComponent(query)}&municipality=${selectedMunicipality}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-pill">
            <Sparkles size={14} /> Maharashtra Municipal Civic Innovation (PSWB 02)
          </div>

          <h1 className="hero-title">
            Never Get Lost in <span className="hero-title-accent">Government Bureaucracy</span> Again.
          </h1>

          <p className="hero-subtitle">
            Statitude converts complex, fragmented Maharashtra municipal procedures into verified step-by-step dependency graphs, official office GPS routes, document checklists, and progress trackers.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="search-box-card">
            <div className="search-input-wrap">
              <Search size={17} color="var(--primary-600)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What do you need to do? (e.g. baby birth certificate, open store, passport, gumasta)..."
                className="search-input"
              />
            </div>

            <select
              value={selectedMunicipality}
              onChange={(e) => changeMunicipality(e.target.value)}
              className="municipality-select"
            >
              <option value="ALL">All Municipalities</option>
              <option value="PMC">Pune (PMC)</option>
              <option value="BMC">Mumbai (BMC / MCGM)</option>
              <option value="PCMC">Pimpri-Chinchwad (PCMC)</option>
              <option value="STATEWIDE">Maharashtra (Statewide)</option>
            </select>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.45rem 1rem' }}>
              Find My Path <ArrowRight size={14} />
            </button>
          </form>

          {/* Synonym / Query Suggestion Pills */}
          <div className="suggestion-pills">
            <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Popular Searches:</span>
            <button type="button" onClick={() => handleSuggestionClick('baby')} className="suggestion-pill">
              👶 baby → Birth Certificate
            </button>
            <button type="button" onClick={() => handleSuggestionClick('dukan store')} className="suggestion-pill">
              🏪 dukan / store → Shop Act Gumasta
            </button>
            <button type="button" onClick={() => handleSuggestionClick('flight abroad')} className="suggestion-pill">
              ✈️ flight / abroad → Passport Seva
            </button>
            <button type="button" onClick={() => handleSuggestionClick('trade license')} className="suggestion-pill">
              🏭 PCMC Trade License
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section style={{ padding: '1.25rem 0', background: '#FFFFFF', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', marginBottom: '2.5rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--primary-600)' }}>4</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Indexed Municipalities</div>
          </div>
          <div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#10B981' }}>100%</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Statutory Dependency Graphs</div>
          </div>
          <div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#8B5CF6' }}>24</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verified Office GPS Coordinates</div>
          </div>
          <div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#F59E0B' }}>₹0</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hidden Agent Commissions</div>
          </div>
        </div>
      </section>

      {/* Municipalities Section */}
      <section className="container" style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Indexed Jurisdictions
            </span>
            <h2 style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>Select Your Municipal Corporation</h2>
          </div>
          <Link to="/municipality" className="btn btn-outline btn-sm">
            View All Municipal Portals <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid-4">
          {municipalities.map((m) => (
            <div 
              key={m.code} 
              className="card card-interactive"
              onClick={() => {
                changeMunicipality(m.code);
                navigate(`/tasks?municipality=${m.code}`);
              }}
              style={{ cursor: 'pointer', padding: '1.1rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span className={`badge ${m.code === 'PMC' ? 'badge-pmc' : m.code === 'BMC' ? 'badge-bmc' : m.code === 'PCMC' ? 'badge-pcmc' : 'badge-statewide'}`}>
                  {m.code}
                </span>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {m.taskCount} {m.taskCount === 1 ? 'Procedure' : 'Procedures'}
                </span>
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{m.name || m.city}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                {m.tagline || `${m.city}, Maharashtra`}
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--primary-600)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                Browse Roadmaps <ArrowRight size={12} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Civic Roadmaps */}
      <section className="container" style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Verified Procedures
            </span>
            <h2 style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>Popular Statutory Roadmaps</h2>
          </div>
          <Link to="/tasks" className="btn btn-outline btn-sm">
            Explore All Procedures <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid-3">
          {tasks.map((task, idx) => (
            <TaskCard key={task._id} task={task} index={idx} />
          ))}
        </div>
      </section>

      {/* Core Platform Pillars */}
      <section style={{ background: '#FFFFFF', padding: '2.5rem 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 2rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Why Statitude Works
            </span>
            <h2 style={{ fontSize: '1.5rem', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
              Built to Solve Real Administrative Friction
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Citizens face unexpected rejections, missing prerequisites, and incorrect office visits. Statitude solves every barrier systematically.
            </p>
          </div>

          <div className="grid-3">
            <div className="card" style={{ padding: '1.25rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-600)', marginBottom: '0.85rem' }}>
                <GitFork size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Visual Dependency Graph</h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Powered by React Flow. Understand which document or digital signature must come first before visiting a municipal license desk.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--accent-emerald-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669', marginBottom: '0.85rem' }}>
                <Compass size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>GPS Office Route Maps</h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Leaflet and OpenStreetMap integration. See all required ward offices and CFC counters plotted with one-click Google Maps driving navigation.
              </p>
            </div>

            <div className="card" style={{ padding: '1.25rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--accent-purple-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed', marginBottom: '0.85rem' }}>
                <FileCheck2 size={20} />
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Proof Tracker &amp; Upload</h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Mark steps complete, attach challan PDF/photo receipts (up to 5MB), and track your exact progress until final certificate issuance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="container" style={{ padding: '2.5rem 1.25rem', textAlign: 'center' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--primary-900), #0f172a)', borderRadius: 'var(--radius-lg)', padding: '2.25rem 1.5rem', color: 'white' }}>
          <h2 style={{ fontSize: '1.65rem', color: 'white', marginBottom: '0.65rem' }}>
            Ready to Navigate Your Municipal Procedure?
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', maxWidth: '560px', margin: '0 auto 1.5rem' }}>
            Choose your task, follow the statutory roadmap, and get your certificates without agents or bureaucratic loops.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/tasks" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #3b82f6, #10b981)', padding: '0.55rem 1.15rem' }}>
              Start Exploring Roadmaps <ArrowRight size={15} />
            </Link>
            <Link to="/chat" className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'rgba(255,255,255,0.2)', padding: '0.55rem 1.15rem' }}>
              Ask CivicBot in Marathi / Hindi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
