import './App.css';
import {useParams} from 'react-router-dom';
import {useState, useEffect} from 'react';

function App(){
  const { id } = useParams();
  const [actor, setActor] = useState(null);


  useEffect(() => {
    async function fetchActor() {
      const url = `https://api.themoviedb.org/3/person/${id}?append_to_response=movie_credits&api_key=c1adf5ce15f1e53f671e73d0a755f299`;
      const response = await fetch(url);
      const data = await response.json();
      setActor(data);
    }

    fetchActor();
  }, []);

  const movies = actor?.movie_credits?.cast ?? [];

  function handleClick(movie){
    if(movie !== null) window.location.href = `http://localhost:8000/movie.html?id=${movie.id}`;
  }

  return (
    <>
      <header>
        <div>
          <span>🎬</span>
          <span id="cinematch">CINEMATCH</span>
        </div>

        <div className="nav">
          <span style={{ color: 'white' }}>Discover</span>
          <span style={{ color: 'white' }}>Watchlist</span>
        </div>
      </header>

      {actor && (
        <div className="actor-box">
          {actor.profile_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
              alt={actor.name}
            />
          )}

          <div className="actor-details">
            <h1>{actor.name}</h1>
            <p>{actor.birthday}</p>
            <p>{actor.place_of_birth}</p>
            <p id="biography">{actor.biography}</p>
          </div>
        </div>
      )}

      <div id="known-for">
        <h4 style={{ textAlign: 'left', padding: '1rem' }}>Known For</h4>

        <div id="famous-movies-of-actor">
          {movies.map((movie) => (
            <button id="each-movie-of-actor" key={movie.id} onClick={() => handleClick(movie)}>
              
              {movie.poster_path && movie.title && (
              <>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              
              <p>{movie.title}</p>
              </>
              )
              }
              
            </button>
          ))}
        </div>
      </div>

    
  </>
  );
}

export default App;