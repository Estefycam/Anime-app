import { useEffect, useState } from "react";
import Buscador from "./Buscador";

function MiApi() {
  const [animes, setAnimes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [orden, setOrden] = useState("");

  // Función que llama a la API de Jikan
  const consultarApi = async () => {
    try {
      setCargando(true);
      setError("");

      let url = "";

      if (busqueda.trim() === "") {
        // Si no hay texto, traemos los top animes
        url = "https://api.jikan.moe/v4/top/anime";
      } else {
        // Si hay texto, buscamos por nombre
        const query = encodeURIComponent(busqueda.trim());
        url = `https://api.jikan.moe/v4/anime?q=${query}`;
      }

      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error("Respuesta no válida de la API");
      }

      const datos = await respuesta.json();

      // Si la API no trae array, dejamos lista vacía
      if (!Array.isArray(datos.data)) {
        setAnimes([]);
        return;
      }

      setAnimes(datos.data);
    } catch (err) {
      console.error("Error al consultar API:", err);
      setError("Ocurrió un problema al consultar la API. Intenta nuevamente.");
      setAnimes([]);
    } finally {
      setCargando(false);
    }
  };

  // Ejecutar la consulta cada vez que cambie la búsqueda (con pequeño delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      consultarApi();
    }, 500); // 500 ms = medio segundo

    // Limpiar el timer si el usuario sigue escribiendo
    return () => clearTimeout(timer);
  }, [busqueda]);

  // Ordenar por año (más nuevo primero)
  const ordenarPorAno = () => {
    const copia = [...animes];
    copia.sort((a, b) => {
      const yearA = a.year || 0;
      const yearB = b.year || 0;
      return yearB - yearA;
    });
    setAnimes(copia);
    setOrden("anio");
  };

  // Ordenar por score (mayor primero)
  const ordenarPorScore = () => {
    const copia = [...animes];
    copia.sort((a, b) => {
      const scoreA = a.score || 0;
      const scoreB = b.score || 0;
      return scoreB - scoreA;
    });
    setAnimes(copia);
    setOrden("score");
  };

  return (
    <section style={{ marginTop: "20px" }}>
      {/* Buscador controlado */}
      <Buscador valor={busqueda} onCambiar={setBusqueda} />

      {/* Botones de ordenamiento */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={ordenarPorAno}
          style={{
            padding: "8px 12px",
            marginRight: "10px",
            cursor: "pointer",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: orden === "anio" ? "#e0ecff" : "#f5f5f5",
          }}
        >
          Ordenar por Año
        </button>

        <button
          onClick={ordenarPorScore}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: orden === "score" ? "#e0ecff" : "#f5f5f5",
          }}
        >
          Ordenar por Score
        </button>
      </div>

      {/* Mensajes de estado */}
      {cargando && <p>Cargando animes...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!cargando && !error && animes.length === 0 && (
        <p>No se encontraron resultados.</p>
      )}

      <h3>Resultados:</h3>

      {/* Tarjetas de animes */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        {animes.map((anime) => (
          <div
            key={anime.mal_id}
            style={{
              borderRadius: "12px",
              padding: "12px",
              width: "220px",
              textAlign: "center",
              backgroundColor: "white",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
              e.currentTarget.style.boxShadow =
                "0 8px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow =
                "0 4px 10px rgba(0,0,0,0.1)";
            }}
          >
            {/* Imagen protegida por si falta algo */}
            {anime.images?.jpg?.image_url && (
              <img
                src={anime.images.jpg.image_url}
                alt={anime.title}
                style={{
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "8px",
                }}
              />
            )}

            <h4 style={{ marginBottom: "6px" }}>{anime.title}</h4>
            <p style={{ margin: "4px 0" }}>
              <strong>Año:</strong> {anime.year || "Desconocido"}
            </p>
            <p style={{ margin: "4px 0" }}>
              <strong>Tipo:</strong> {anime.type}
            </p>
            <p style={{ margin: "4px 0" }}>
              <strong>Score:</strong> {anime.score || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MiApi;
