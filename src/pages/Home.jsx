// Home recebe duas props vindas do App:
// - sistema: nome do sistema (constante definida no App)
// - total: quantidade de itens, calculada no App com registros.length
function Home({ sistema, total }) {
  return (
    <section>
      <h1>{sistema}</h1>
      <p>Desenvolvido por Davi Livino.</p>
      <p>Itens cadastrados: <strong>{total}</strong></p>
    </section>
  );
}

export default Home;
