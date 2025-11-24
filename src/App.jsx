import Curso from "./curso.jsx";

function App() {
  const cursos = [
    { nome: "Programação Web", carga: 40, professor: "Carlos Alberto" },
    { nome: "Sonegação de impostos", carga: 30, professor: "Marina Souza" },
    { nome: "Desvio Fiscal", carga: 50, professor: "Ana Martins" },
  ];

  return (
    <div>
      <h1>Lista de Cursos</h1>

      {cursos.map((c, index) => (
        <Curso 
          key={index}
          nome={c.nome}
          carga={c.carga}
          professor={c.professor}
        />
      ))}
    </div>
  );
}

export default App;