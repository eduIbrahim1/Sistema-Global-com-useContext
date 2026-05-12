# Sistema Global com useContext

Projeto React utilizando Context API para gerenciamento global de estados.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
  context/
    ThemeContext.jsx   → contexto de tema claro/escuro
    UserContext.jsx    → contexto de dados do usuário
  components/
    Header.jsx         → cabeçalho (consome ThemeContext e UserContext)
    Header.css
  pages/
    Perfil.jsx         → página de perfil (consome UserContext e ThemeContext)
    Perfil.css
    Configuracoes.jsx  → página de configurações (consome ambos os contextos)
    Configuracoes.css
  App.jsx              → provider global + navegação
  App.css
  main.jsx
```

## Funcionalidades

- Alternância de tema claro/escuro via ThemeContext
- Edição de dados do usuário via UserContext
- 2 componentes consumindo os contextos (Perfil e Configurações)
- Interface funcional com navegação entre páginas
- CSS organizado por componente
