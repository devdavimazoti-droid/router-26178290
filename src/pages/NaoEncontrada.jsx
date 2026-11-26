import { Link, useLocation } from "react-router-dom";

// Rota coringa (*): useLocation devolve o caminho que o usuário digitou.
function NaoEncontrada() {
  const { pathname } = useLocation();

  return (
    <section>
      <h1>Página não encontrada</h1>
      <p>O caminho <code>{pathname}</code> não existe.</p>
      <Link to="/">Voltar para a Home</Link>
    </section>
  );
}

export default NaoEncontrada;
