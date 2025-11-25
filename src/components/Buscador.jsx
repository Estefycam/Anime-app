function Buscador({ valor, onCambiar }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label htmlFor="buscador">Buscar anime: </label>
      <input
        id="buscador"
        type="text"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        placeholder="Escribe el nombre de un anime..."
        style={{ padding: "8px", width: "260px" }}
      />
    </div>
  );
}

export default Buscador;
