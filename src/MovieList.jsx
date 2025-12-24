import { useEffect, useState } from "react";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const styles = {
    page: {
      padding: "30px",
      backgroundColor: "#0f172a",
      minHeight: "100vh",
      color: "#fff"
    },
    title: {
      textAlign: "center",
      marginBottom: "30px"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "25px"
    },
    card: {
      backgroundColor: "#020617",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
      transition: "transform 0.3s"
    },
    image: {
      width: "100%",
      height: "320px",
      objectFit: "cover"
    },
    cardBody: {
      padding: "15px",
      textAlign: "center"
    },
    movieTitle: {
      marginBottom: "10px"
    },
    button: {
      padding: "8px 16px",
      borderRadius: "20px",
      border: "none",
      backgroundColor: "#ef4444",
      color: "#fff",
      cursor: "pointer",
      fontWeight: "bold"
    }
  };
  

  useEffect(() => {
    fetch("http://localhost:9876/test/movies")
      .then(res => res.json())
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading movies...</h2>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🎬 Movie Gallery</h1>

      <div style={styles.grid}>
        {movies.map(movie => (
          <div key={movie.id} style={styles.card}>
            <img
              src={movie.imageUrl}
              alt={movie.title}
              style={styles.image}
            />
            <div style={styles.cardBody}>
              <h3 style={styles.movieTitle}>{movie.title}</h3>
              <button style={styles.button}>▶ Play</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
