import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Search, Popcorn, ArrowLeft, Star, Clock, Flame, TrendingUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = "https://movie-rec-466x.onrender.com";

const App = () => {
    const [view, setView] = useState('home'); // home | details
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [recommendations, setRecommendations] = useState({ tfidf: [], genre: [] });
    const [category, setCategory] = useState('trending');
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Fetch initial feed
    useEffect(() => {
        if (view === 'home' && !searchQuery) {
            fetchFeed(category);
        }
    }, [category, view, searchQuery]);

    const fetchFeed = async (cat) => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/home`, { params: { category: cat, limit: 20 } });
            setMovies(res.data);
        } catch (err) {
            console.error("Feed error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (val) => {
        setSearchQuery(val);
        if (val.length > 2) {
            try {
                const res = await axios.get(`${API_BASE}/tmdb/search`, { params: { query: val } });
                setSuggestions(res.data.results.slice(0, 6));
                setShowSuggestions(true);
            } catch (err) {
                console.error("Search error:", err);
            }
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const openDetails = async (tmdbId) => {
        setLoading(true);
        setView('details');
        setShowSuggestions(false);
        try {
            const res = await axios.get(`${API_BASE}/movie/id/${tmdbId}`);
            setSelectedMovie(res.data);

            // Fetch recommendations via search bundle (uses title)
            const bundle = await axios.get(`${API_BASE}/movie/search`, {
                params: { query: res.data.title, tfidf_top_n: 10, genre_limit: 10 }
            });

            setRecommendations({
                tfidf: bundle.data.tfidf_recommendations.map(r => r.tmdb).filter(Boolean),
                genre: bundle.data.genre_recommendations
            });
        } catch (err) {
            console.error("Details error:", err);
        } finally {
            setLoading(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const goHome = () => {
        setView('home');
        setSelectedMovie(null);
        setSearchQuery('');
    };

    return (
        <div className="app-container">
            <header>
                <div className="logo" onClick={goHome} style={{ cursor: 'pointer' }}>
                    <Popcorn size={28} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                    CINEMATCH
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {['trending', 'popular', 'top_rated'].map(cat => (
                        <button
                            key={cat}
                            onClick={() => { setCategory(cat); goHome(); }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: category === cat ? 'var(--accent-primary)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                textTransform: 'uppercase'
                            }}
                        >
                            {cat.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </header>

            <main>
                {view === 'home' ? (
                    <div>
                        {/* HERO SECTION */}
                        <section style={{
                            padding: '4rem 2rem',
                            textAlign: 'center',
                            background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070") center/cover',
                            marginBottom: '2rem',
                            borderRadius: '0 0 40px 40px'
                        }}>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem' }}
                            >
                                Find Your Next <span style={{ color: 'var(--accent-primary)' }}>Favorite Movie</span>
                            </motion.h1>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                                Our AI-powered recommendation engine analyzes plots, genres, and themes to find movies you'll actually enjoy.
                            </p>

                            <div className="search-container" style={{ margin: '0 auto' }}>
                                <Search className="search-icon" size={20} />
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Type a movie you like (e.g. Inception, Avengers)..."
                                    value={searchQuery}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
                                    style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
                                />

                                <AnimatePresence>
                                    {showSuggestions && suggestions.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="suggestions-list"
                                        >
                                            {suggestions.map(s => (
                                                <div key={s.id} className="suggestion-item" onClick={() => openDetails(s.id)}>
                                                    <img src={s.poster_path ? `https://image.tmdb.org/t/p/w92${s.poster_path}` : 'https://via.placeholder.com/92x138'} alt="" />
                                                    <div style={{ textAlign: 'left' }}>
                                                        <div style={{ fontWeight: 600 }}>{s.title}</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.release_date?.split('-')[0]}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </section>

                        <div style={{ padding: '0 2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <h2 className="section-title">{category.replace('_', ' ').toUpperCase()}</h2>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)' }}></div>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }}></div>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }}></div>
                                </div>
                            </div>

                            {loading && movies.length === 0 ? (
                                <div className="loading-container"><span className="loader"></span></div>
                            ) : (
                                <motion.div
                                    layout
                                    className="movie-grid"
                                >
                                    {movies.map((m, idx) => (
                                        <motion.div
                                            key={m.tmdb_id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                        >
                                            <MovieCard movie={m} onClick={() => openDetails(m.tmdb_id)} />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="details-view" style={{ padding: '2rem' }}>
                        <button className="back-btn" onClick={goHome}>
                            <ArrowLeft size={18} /> Back to Browse
                        </button>

                        {loading ? (
                            <div className="loading-container"><span className="loader"></span></div>
                        ) : selectedMovie && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <div className="details-container">
                                    <img
                                        className="details-poster"
                                        src={selectedMovie.poster_url}
                                        alt={selectedMovie.title}
                                    />
                                    <div className="details-content">
                                        <h1>{selectedMovie.title}</h1>
                                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                            <span style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Calendar size={16} /> {selectedMovie.release_date?.split('-')[0]}
                                            </span>
                                            <span style={{ color: '#ffd700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Star size={16} fill="#ffd700" /> TMDB Score
                                            </span>
                                        </div>
                                        <div>
                                            {selectedMovie.genres.map(g => (
                                                <span key={g.id} className="genre-tag">{g.name}</span>
                                            ))}
                                        </div>
                                        <p className="overview">{selectedMovie.overview}</p>

                                        {selectedMovie.backdrop_url && (
                                            <div style={{ marginTop: '2rem', borderRadius: '12px', overflow: 'hidden' }}>
                                                <img src={selectedMovie.backdrop_url} alt="" style={{ width: '100%', opacity: 0.6 }} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="recommendations-section">
                                    <h2 className="section-title">Similar Movies You'll Love</h2>
                                    <div className="movie-grid">
                                        {recommendations.tfidf.length > 0 ? (
                                            recommendations.tfidf.map(m => (
                                                <MovieCard key={m.tmdb_id} movie={m} onClick={() => openDetails(m.tmdb_id)} />
                                            ))
                                        ) : (
                                            <div style={{ color: 'var(--text-muted)' }}>Finding similar movies based on plot...</div>
                                        )}
                                    </div>

                                    <h2 className="section-title" style={{ marginTop: '3rem' }}>More Like This (Genre)</h2>
                                    <div className="movie-grid">
                                        {recommendations.genre.map(m => (
                                            <MovieCard key={m.tmdb_id} movie={m} onClick={() => openDetails(m.tmdb_id)} />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                )}
            </main>

            <footer style={{ padding: '4rem 2rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <p>© 2026 CineMatch AI. Powered by TMDB & Content-Based Filtering.</p>
            </footer>
        </div>
    );
};

const MovieCard = ({ movie, onClick }) => (
    <motion.div
        layout
        whileHover={{ y: -10 }}
        className="movie-card"
        onClick={onClick}
    >
        <img className="movie-poster" src={movie.poster_url || 'https://via.placeholder.com/500x750?text=No+Poster'} alt={movie.title} />
        <div className="movie-info">
            <div className="movie-title">{movie.title}</div>
            <div className="movie-meta">
                <span>{movie.release_date?.split('-')[0]}</span>
                <span style={{ color: 'var(--accent-primary)' }}>View Details</span>
            </div>
        </div>
    </motion.div>
);

export default App;
