function Curso(props) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "10px",
      margin: "10px 0",
      width: "260px"
    }}>
      <h3>{props.nome}</h3>
      <p>Carga Horária: {props.carga}h</p>
      <p>Professor: {props.professor}</p>
    </div>
  );
}

export default Curso;