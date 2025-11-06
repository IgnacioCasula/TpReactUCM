import { useForm } from 'react-hook-form';
import { moviesData } from '../data/moviesData';
import { useState, useEffect } from 'react';
import './RatingForm.css';

function RatingForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [ratings, setRatings] = useState([]);

  // Cargar valoraciones del localStorage al iniciar
  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem('movieRatings')) || [];
    setRatings(savedRatings);
  }, []);

  const onSubmit = (data) => {
    const newRating = {
      id: Date.now(),
      ...data,
      movieTitle: moviesData.find(m => m.id === parseInt(data.movieId))?.title,
      date: new Date().toLocaleDateString('es-ES')
    };

    const updatedRatings = [...ratings, newRating];
    setRatings(updatedRatings);
    localStorage.setItem('movieRatings', JSON.stringify(updatedRatings));
    reset();
    alert('¡Gracias por tu valoración!');
  };

  return (
    <div className="rating-form-page">
      <h1>Valorar Películas del UCM</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="rating-form">
        <div className="form-group">
          <label>Selecciona una película:</label>
          <select 
            {...register("movieId", { required: "Debes seleccionar una película" })}
            className={errors.movieId ? "error" : ""}
          >
            <option value="">-- Elegir película --</option>
            {moviesData.map(movie => (
              <option key={movie.id} value={movie.id}>
                {movie.title} ({movie.year})
              </option>
            ))}
          </select>
          {errors.movieId && <span className="error-message">{errors.movieId.message}</span>}
        </div>

        <div className="form-group">
          <label>Tu calificación (1-5 estrellas):</label>
          <input 
            type="number" 
            min="1"
            max="5"
            {...register("rating", { 
              required: "La calificación es requerida",
              min: { value: 1, message: "Mínimo 1 estrella" },
              max: { value: 5, message: "Máximo 5 estrellas" }
            })}
            className={errors.rating ? "error" : ""}
            placeholder="Ej: 4"
          />
          {errors.rating && <span className="error-message">{errors.rating.message}</span>}
        </div>

        <div className="form-group">
          <label>Tu comentario:</label>
          <textarea 
            rows="4"
            {...register("comment", { 
              required: "El comentario es obligatorio",
              minLength: { value: 10, message: "Mínimo 10 caracteres" }
            })}
            className={errors.comment ? "error" : ""}
            placeholder="¿Qué te pareció esta película?..."
          ></textarea>
          {errors.comment && <span className="error-message">{errors.comment.message}</span>}
        </div>

        <div className="form-group">
          <label>Tu nombre (opcional):</label>
          <input 
            type="text" 
            {...register("userName")}
            placeholder="Cómo quieres que te llamemos"
          />
        </div>

        <button type="submit" className="submit-button">Enviar Valoración</button>
      </form>

      {/* Mostrar valoraciones existentes */}
      <div className="ratings-list">
        <h2>Valoraciones de la Comunidad</h2>
        {ratings.length === 0 ? (
          <p className="no-ratings">Aún no hay valoraciones. ¡Sé el primero en opinar!</p>
        ) : (
          ratings.map(rating => (
            <div key={rating.id} className="rating-item">
              <div className="rating-header">
                <h3>{rating.movieTitle}</h3>
                <span className="rating-stars">{"⭐".repeat(parseInt(rating.rating))}</span>
              </div>
              <p className="rating-comment">{rating.comment}</p>
              <div className="rating-footer">
                <span className="rating-user">{rating.userName || "Anónimo"}</span>
                <span className="rating-date">{rating.date}</span>
              </div>
            </div>
          )).reverse() // Mostrar las más recientes primero
        )}
      </div>
    </div>
  );
}

export default RatingForm;