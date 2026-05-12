import { useTema } from "../context/ThemeContext";
import { useUsuario } from "../context/UserContext";
import "./Configuracoes.css";

function Configuracoes() {
  const { tema, alternarTema } = useTema();
  const { usuario } = useUsuario();

  return (
    <div className={`config ${tema}`}>
      <h2>Configurações</h2>

      <div className="config-item">
        <span>Tema atual: <strong>{tema === "claro" ? "Claro ☀️" : "Escuro 🌙"}</strong></span>
        <button onClick={alternarTema}>Alternar tema</button>
      </div>

      <div className="config-item">
        <span>Usuário logado: <strong>{usuario.nome}</strong></span>
      </div>

      <div className="config-item">
        <span>Cargo: <strong>{usuario.cargo}</strong></span>
      </div>
    </div>
  );
}

export default Configuracoes;
