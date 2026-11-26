import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Rodape from "./components/Rodape.jsx";
import Home from "./pages/Home.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import Visualizacao from "./pages/Visualizacao.jsx";
import NaoEncontrada from "./pages/NaoEncontrada.jsx";

const SISTEMA = "Almoxarifado industrial — Davi";

function App() {
  // Estado centralizado: o array de itens vive aqui e as páginas recebem por props.
  const [registros, setRegistros] = useState([
    { id: 1, descricao: "Parafuso sextavado M8", quantidade: 500, unidade: "un", codigo: "ALM-001" },
    { id: 2, descricao: "Graxa industrial", quantidade: 40, unidade: "kg", codigo: "RA 26178290" },
    { id: 3, descricao: "Cabo de aço", quantidade: 120, unidade: "m", codigo: "ALM-003" },
  ]);

  // Função passada ao Cadastro: adiciona um item novo sem mutar o array (usa spread).
  function adicionarRegistro(novo) {
    setRegistros([...registros, novo]);
  }

  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home sistema={SISTEMA} total={registros.length} />} />
          <Route
            path="/itens/novo"
            element={<Cadastro registros={registros} adicionarRegistro={adicionarRegistro} />}
          />
          <Route
            path="/itens"
            element={<Visualizacao title="Itens do almoxarifado" registros={registros} />}
          />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </div>
  );
}

export default App;
