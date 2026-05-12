import { useTema } from "../context/ThemeContext";
import { useUsuario } from "../context/UserContext";
import "./Header.css";

function Header() {
  const { tema, alternarTema } = useTema();
  const { usuario } = useUsuario();

  return (
    <header className={`header ${tema}`}>
      <h1>Sistema Global</h1>
      <div className="header-info">
        <span>Olá, {usuario.nome}</span>
        <button onClick={alternarTema}>
          {tema === "claro" ? "🌙 Escuro" : "☀️ Claro"}
        </button>
      </div>
    </header>
  );
}

export default Header;
