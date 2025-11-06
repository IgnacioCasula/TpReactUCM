import { useParams, Link } from 'react-router-dom';
import { moviesData } from '../data/moviesData';
import './MovieDetail.css';

function MovieDetail() {
  const { id } = useParams();
  const movie = moviesData.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail">
        <h2>Película no encontrada</h2>
        <Link to="/">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <Link to="/" className="back-button">← Volver al inicio</Link>
      
      <div className="movie-detail-content">
        <div className="movie-poster-large">
          <img src={movie.image} alt={movie.title} />
        </div>
        
        <div className="movie-info-detail">
          <h1>{movie.title}</h1>
          <div className="movie-meta">
            <span>Año: {movie.year}</span>
            <span>Orden Cronológico: #{movie.chronologyOrder}</span>
          </div>
          
          <div className="synopsis">
            <h3>Sinopsis</h3>
            <p>{movie.synopsis}</p>
          </div>
          
          <div className="trailer">
            <h3>Tráiler</h3>
            <div className="video-container">
              <iframe
                width="560"
                height="315"
                src={movie.trailer}
                title={`Tráiler de ${movie.title}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
          
          <Link to="/formulario" className="rate-button">
            Valorar esta película
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;