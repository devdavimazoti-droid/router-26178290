import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UNIDADES = ["un", "kg", "m"];
const VAZIO = { descricao: "", quantidade: "", unidade: "", codigo: "" };

// Cadastro recebe do App:
// - registros: a lista atual, usada só para checar descrição repetida (regra B = 2)
// - adicionarRegistro: função criada no App que guarda o item novo no estado
function Cadastro({ registros, adicionarRegistro }) {
  const [form, setForm] = useState(VAZIO);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  // Formulário controlado: cada campo é atualizado pelo nome (name) do input.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Regra geral: nenhum campo pode ficar vazio.
    if (!form.descricao.trim() || form.quantidade === "" || !form.unidade || !form.codigo.trim()) {
      setErro("Preencha todos os campos.");
      return;
    }

    // Regra B = 2: não aceita descrição repetida, sem diferenciar maiúsculas de minúsculas.
    const repetido = registros.some(
      (r) => r.descricao.trim().toLowerCase() === form.descricao.trim().toLowerCase()
    );
    if (repetido) {
      setErro("Já existe um item com essa descrição.");
      return;
    }

    adicionarRegistro({
      id: Date.now(),
      descricao: form.descricao.trim(),
      quantidade: Number(form.quantidade),
      unidade: form.unidade,
      codigo: form.codigo.trim(),
    });
    navigate("/itens");
  }

  return (
    <section>
      <h1>Novo item</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Descrição
          <input name="descricao" value={form.descricao} onChange={handleChange} />
        </label>
        <label>
          Quantidade
          <input name="quantidade" type="number" value={form.quantidade} onChange={handleChange} />
        </label>
        <label>
          Unidade
          <select name="unidade" value={form.unidade} onChange={handleChange}>
            <option value="">Selecione</option>
            {UNIDADES.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </label>
        <label>
          Código
          <input name="codigo" value={form.codigo} onChange={handleChange} />
        </label>
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">Salvar</button>
      </form>
    </section>
  );
}

export default Cadastro;
