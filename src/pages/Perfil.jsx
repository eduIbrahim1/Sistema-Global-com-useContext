import { useState } from "react";
import { useUsuario } from "../context/UserContext";
import { useTema } from "../context/ThemeContext";
import "./Perfil.css";

function Perfil() {
  const { usuario, atualizarUsuario } = useUsuario();
  const { tema } = useTema();

  const [form, setForm] = useState({ ...usuario });
  const [salvo, setSalvo] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSalvar() {
    atualizarUsuario(form);
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2000);
  }

  return (
    <div className={`perfil ${tema}`}>
      <h2>Perfil do Usuário</h2>

      <div className="campo">
        <label>Nome</label>
        <input name="nome" value={form.nome} onChange={handleChange} />
      </div>

      <div className="campo">
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
      </div>

      <div className="campo">
        <label>Cargo</label>
        <input name="cargo" value={form.cargo} onChange={handleChange} />
      </div>

      <button onClick={handleSalvar}>Salvar</button>
      {salvo && <p className="sucesso">Dados salvos com sucesso!</p>}

      <div className="exibicao">
        <h3>Dados atuais no contexto:</h3>
        <p><strong>Nome:</strong> {usuario.nome}</p>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>Cargo:</strong> {usuario.cargo}</p>
      </div>
    </div>
  );
}

export default Perfil;
