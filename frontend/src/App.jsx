
import { useEffect, useMemo, useState } from "react";
import "./App.css";

// Spring Boot API URL
const API_URL = "http://localhost:8080/api/properties";

// Default property images based on accommodation type
const propertyImages = {
  PG: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=85",
  "1BHK": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85",
  "1RK": "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=85",
  Flat: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  default:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
};

const getPropertyImage = (type) =>
  propertyImages[type] || propertyImages.default;

const formatRupees = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function App() {
  // Properties fetched from Spring Boot and MySQL
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filter states
  const [location, setLocation] = useState("All locations");
  const [type, setType] = useState("All types");
  const [budget, setBudget] = useState("15000");
  const [search, setSearch] = useState("");

  // Favorites
  const [favorites, setFavorites] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  // Fetch properties from Spring Boot
  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch properties from server.");
      }

      const data = await response.json();

      setProperties(data);
    } catch (err) {
      setError(
        "Unable to connect to CampusNest server. Please make sure Spring Boot is running."
      );
      console.error("Property API error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Get unique locations from database records
  const availableLocations = useMemo(() => {
    return [...new Set(properties.map((p) => p.location).filter(Boolean))];
  }, [properties]);

  // Get unique accommodation types from database records
  const availableTypes = useMemo(() => {
    return [
      ...new Set(properties.map((p) => p.propertyType).filter(Boolean)),
    ];
  }, [properties]);

  // Filter properties
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesLocation =
        location === "All locations" || property.location === location;

      const matchesType =
        type === "All types" || property.propertyType === type;

      const matchesBudget =
        Number(property.rent) <= Number(budget);

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        (property.title || "").toLowerCase().includes(query) ||
        (property.location || "").toLowerCase().includes(query) ||
        (property.propertyType || "").toLowerCase().includes(query) ||
        (property.description || "").toLowerCase().includes(query);

      const matchesSaved =
        !showSaved || favorites.includes(property.id);

      return (
        matchesLocation &&
        matchesType &&
        matchesBudget &&
        matchesSearch &&
        matchesSaved
      );
    });
  }, [
    properties,
    location,
    type,
    budget,
    search,
    favorites,
    showSaved,
  ]);

  // Toggle favorite property
  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  // Reset filters
  function resetFilters() {
    setLocation("All locations");
    setType("All types");
    setBudget("15000");
    setSearch("");
    setShowSaved(false);
  }

  // Property details
  function showPropertyDetails(property) {
    alert(
      `${property.title}\n\n` +
        `Type: ${property.propertyType}\n` +
        `Location: ${property.location}\n` +
        `Monthly Rent: ${formatRupees(property.rent)}\n` +
        `Security Deposit: ${formatRupees(property.deposit)}\n` +
        `Bedrooms: ${property.bedrooms}\n` +
        `Furnished: ${property.furnished ? "Yes" : "No"}\n` +
        `Availability: ${property.available ? "Available" : "Unavailable"}\n\n` +
        `${property.description || "No description available."}`
    );
  }

  return (
    <div className="app-shell">
      {/* Navigation */}
      <header className="navbar">
        <a className="brand" href="#" aria-label="CampusNest home">
          <span className="brand-mark">
            C<span>N</span>
          </span>
          <span>
            campus<span className="brand-accent">nest</span>
          </span>
        </a>

        <nav className="nav-links">
          <a className="active-link" href="#explore">
            Explore stays
          </a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About us</a>
        </nav>

        <div className="nav-actions">
          <button
            className={`saved-button ${showSaved ? "saved-active" : ""}`}
            onClick={() => setShowSaved(!showSaved)}
          >
            ♡ Saved ({favorites.length})
          </button>

          <button
            className="owner-button"
            onClick={() =>
              alert("Owner listing feature is coming soon!")
            }
          >
            List your property <span>↗</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              YOUR NEXT CHAPTER STARTS HERE
            </div>

            <h1>
              Find your place.
              <br />
              Find your <span>people.</span>
            </h1>

            <p className="hero-description">
              Discover student-friendly flats, PGs and rooms near
              your campus. Less searching, more living.
            </p>

            <div className="hero-stats">
              <div>
                <strong>Student-first</strong>
                <span>Designed for campus life</span>
              </div>

              <div>
                <strong>Budget-aware</strong>
                <span>Compare before you decide</span>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image" />

            <div className="floating-note note-top">
              <span className="note-icon">⌂</span>
              <span>
                <strong>Your next home</strong>
                <small>Closer to campus</small>
              </span>
            </div>

            <div className="floating-note note-bottom">
              <span className="avatar-stack">✦</span>
              <span>
                <strong>Room for you</strong>
                <small>Space to feel at home</small>
              </span>
            </div>

            <div className="art-decoration decoration-one" />
            <div className="art-decoration decoration-two" />
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section" aria-label="Find accommodation">
          <div className="search-heading">
            <span className="search-heading-icon">⌕</span>

            <div>
              <h2>Find your kind of place</h2>
              <p>Make the search yours.</p>
            </div>
          </div>

          <form
            className="search-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="field">
              <span>LOCATION</span>

              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                <option value="All locations">All locations</option>

                {availableLocations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>ACCOMMODATION</span>

              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option value="All types">All types</option>

                {availableTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>MONTHLY BUDGET</span>

              <select
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
              >
                <option value="5000">Up to ₹5,000</option>
                <option value="8000">Up to ₹8,000</option>
                <option value="10000">Up to ₹10,000</option>
                <option value="15000">Up to ₹15,000</option>
                <option value="20000">Up to ₹20,000</option>
                <option value="30000">Up to ₹30,000</option>
                <option value="50000">Up to ₹50,000</option>
              </select>
            </label>

            <button className="search-button" type="submit">
              Search stays <span>→</span>
            </button>
          </form>
        </section>

        {/* Property Listings */}
        <section className="listings-section" id="explore">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                A PLACE TO CALL YOURS
              </span>

              <h2>
                Explore stays <span className="heading-sparkle">✳</span>
              </h2>

              <p>
                Thoughtfully chosen spaces for your student life.
              </p>
            </div>

            <span className="results-count">
              {loading ? "Loading..." : `${filteredProperties.length} places`}
            </span>
          </div>

          {/* Quick Filters */}
          <div className="quick-filters">
            {["All types", ...availableTypes].map((item) => (
              <button
                key={item}
                className={`filter-chip ${
                  type === item ? "chip-active" : ""
                }`}
                onClick={() => setType(item)}
              >
                {item}
              </button>
            ))}

            <button className="reset-button" onClick={resetFilters}>
              ↺ Reset filters
            </button>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="empty-state">
              <h3>Loading properties...</h3>
              <p>
                Please wait while we fetch listings from CampusNest.
              </p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="empty-state">
              <h3>Unable to load properties</h3>
              <p>{error}</p>

              <button
                className="owner-button"
                onClick={fetchProperties}
              >
                Try again
              </button>
            </div>
          ) : filteredProperties.length > 0 ? (
            /* Property Cards */
            <div className="property-grid">
              {filteredProperties.map((property) => (
                <article className="property-card" key={property.id}>
                  <div className="property-image-wrap">
                    <img
                      src={getPropertyImage(property.propertyType)}
                      alt={`Interior of ${property.title}`}
                      className="property-image"
                      loading="lazy"
                    />

                    <span className="property-type">
                      {property.propertyType}
                    </span>

                    <button
                      className={`favorite-button ${
                        favorites.includes(property.id)
                          ? "is-favorite"
                          : ""
                      }`}
                      onClick={() => toggleFavorite(property.id)}
                      aria-label={
                        favorites.includes(property.id)
                          ? "Remove from saved"
                          : "Save property"
                      }
                    >
                      {favorites.includes(property.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="property-content">
                    <div className="property-title-row">
                      <h3>{property.title}</h3>
                      <span className="rating">New listing</span>
                    </div>

                    <p className="property-location">
                      <span>⌖</span> {property.location}
                    </p>

                    <p className="property-beds">
                      {property.bedrooms === 1
                        ? "1 bedroom"
                        : `${property.bedrooms} bedrooms`}
                    </p>

                    <div className="amenities">
                      <span>
                        {property.furnished
                          ? "Furnished"
                          : "Unfurnished"}
                      </span>

                      <span>
                        {property.available
                          ? "Available"
                          : "Unavailable"}
                      </span>
                    </div>

                    <div className="property-footer">
                      <div className="price">
                        <strong>{formatRupees(property.rent)}</strong>
                        <span>/ month*</span>
                      </div>

                      <button
                        className="details-button"
                        onClick={() => showPropertyDetails(property)}
                      >
                        View details ↗
                      </button>
                    </div>

                    <p className="deposit-note">
                      Security deposit: {formatRupees(property.deposit)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="empty-state">
              <span>⌂</span>
              <h3>No stays match those filters</h3>
              <p>
                Try a higher budget or choose a different location.
              </p>

              <button className="owner-button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}

          <p className="demo-disclaimer">
            * CampusNest demonstration listings. Images are illustrative
            and are not verified photographs of these properties.
          </p>
        </section>

        {/* How It Works */}
        <section className="how-section" id="how-it-works">
          <span className="section-kicker">MADE FOR STUDENT LIFE</span>

          <h2>Finding a place, made simpler.</h2>

          <div className="how-grid">
            <div>
              <span>01</span>
              <h3>Explore</h3>
              <p>Browse stays around your campus.</p>
            </div>

            <div>
              <span>02</span>
              <h3>Compare</h3>
              <p>Check rent, deposits and amenities.</p>
            </div>

            <div>
              <span>03</span>
              <h3>Connect</h3>
              <p>Plan your next step towards a new home.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer" id="about">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark">
            C<span>N</span>
          </span>

          <span>
            campus<span className="brand-accent">nest</span>
          </span>
        </a>

        <p>Find your place. Find your people.</p>

        <span>CampusNest · Student accommodation platform</span>
      </footer>
    </div>
  );
}

export default App;
