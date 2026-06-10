import React, { useState } from "react";
import "./App.css";

function App() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      year: "2010",
      poster:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      title: "Interstellar",
      year: "2014",
      poster:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: "2008",
      poster:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      title: "Avengers: Endgame",
      year: "2019",
      poster:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 5,
      title: "Joker",
      year: "2019",
      poster:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">MovieBox Wishlist</h1>

      <input
        type="text"
        placeholder="Search your favorite movie..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <div className="card" key={movie.id}>
            <img src={movie.poster} alt={movie.title} />
            <h2>{movie.title}</h2>
            <p>{movie.year}</p>
            <button>Add to Wishlist</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;