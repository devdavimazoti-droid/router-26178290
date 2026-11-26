import { Link } from "react-router-dom";

// Visualização recebe do App:
// - title: constante com o título da página
// - registros: o estado (array de itens)
// Formato C = 5: tabela em ordem decrescente de quantidade, com a soma na última linha.
function Visualizacao({ title, registros }) {
  if (registros.length === 0) {
    return (
      <section>
        <h1>{title}</h1>
        <p>Nenhum item cadastrado. <Link to="/itens/novo">Cadastrar o primeiro item</Link></p>
      </section>
    );
  }

  // Copia o array antes de ordenar, para não alterar o estado original.
  const ordenados = [...registros].sort((a, b) => b.quantidade - a.quantidade);
  const soma = registros.reduce((total, r) => total + r.quantidade, 0);

  return (
    <section>
      <h1>{title}</h1>
      <table>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Quantidade</th>
            <th>Unidade</th>
            <th>Código</th>
          </tr>
        </thead>
        <tbody>
          {ordenados.map((registro) => (
            <tr key={registro.id}>
              <td>{registro.descricao}</td>
              <td>{registro.quantidade}</td>
              <td>{registro.unidade}</td>
              <td>{registro.codigo}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td>{soma}</td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}

export default Visualizacao;
