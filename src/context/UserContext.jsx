import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [usuario, setUsuario] = useState({
    nome: "João Silva",
    email: "joao@email.com",
    cargo: "Estudante de TI",
  });

  function atualizarUsuario(novosDados) {
    setUsuario((u) => ({ ...u, ...novosDados }));
  }

  return (
    <UserContext.Provider value={{ usuario, atualizarUsuario }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsuario() {
  return useContext(UserContext);
}
