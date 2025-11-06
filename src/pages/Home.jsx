import { moviesData } from '../data/moviesData';
import MovieCard from '../components/MovieCard';
import './Home.css';

function Home() {
  const sortedMovies = [...moviesData].sort((a, b) => a.chronologyOrder - b.chronologyOrder);

  return (
    <div className="home">
      <header className="home-header">
        <h1>Universo Cinematográfico de Marvel</h1>
        <p>Explora la cronología completa del UCM</p>
      </header>
      
      <div className="movies-grid">
        {sortedMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;