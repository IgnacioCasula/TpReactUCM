import { Link } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-poster" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-year">Año: {movie.year}</p>
        <p className="movie-order">Orden: #{movie.chronologyOrder}</p>
        <Link to={`/movie/${movie.id}`} className="detail-button">
          Ver Detalles
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;