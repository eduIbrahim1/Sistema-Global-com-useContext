import { useState } from "react";
import { ThemeProvider, useTema } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";
import Header from "./components/Header";
import Perfil from "./pages/Perfil";
import Configuracoes from "./pages/Configuracoes";
import "./App.css";

function Conteudo() {
  const { tema } = useTema();
  const [pagina, setPagina] = useState("perfil");

  return (
    <div className={`app ${tema}`}>
      <Header />

      <nav className={`nav ${tema}`}>
        <button
          className={pagina === "perfil" ? "ativo" : ""}
          onClick={() => setPagina("perfil")}
        >
          Perfil
        </button>
        <button
          className={pagina === "config" ? "ativo" : ""}
          onClick={() => setPagina("config")}
        >
          Configurações
        </button>
      </nav>

      <main>
        {pagina === "perfil" && <Perfil />}
        {pagina === "config" && <Configuracoes />}
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Conteudo />
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
