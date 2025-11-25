import MiApi from "./components/MiApi";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
        background:
          "linear-gradient(135deg, #f5f7ff 0%, #ffe9f3 50%, #fef6e4 100%)",
      }}
    >
      <h1>Anime Finder</h1>
      <p>
        Aplicación que consume la API pública Jikan para mostrar animes,
        con buscador y ordenamiento por año y score.
      </p>

      <MiApi />
    </div>
  );
}

export default App;
