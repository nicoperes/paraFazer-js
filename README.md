# PARA FAZER

Uma lista de tarefas (to-do list) construída com **HTML, CSS e JavaScript vanilla** — sem frameworks, sem bibliotecas externas de UI. Projeto de estudos focado em manipulação de DOM, gerenciamento de estado no client-side e UX.

📂 **Repositório:** https://github.com/nicoperes/paraFazer-js

🔎 **DEMO:** https://nicoperes.github.io/paraFazer-js/

<img src="https://github.com/nicoperes/paraFazer-js/blob/main/paraFazerjs.gif" >

## ✨ Funcionalidades

- Criar, editar e excluir tarefas
- Marcar tarefas como concluídas
- **Reordenar tarefas via drag and drop** (nativo, sem bibliotecas)
- Persistência local com `localStorage` — as tarefas não somem ao recarregar a página
- Sistema de **modais de confirmação** feito do zero (para excluir/editar)
- Sistema de **notificações toast** para feedback de ações (sucesso/erro)
- Fechamento de modais via clique fora, botão de fechar ou tecla `Esc`
- Estado vazio tratado (tela de "nenhuma tarefa" com atalho para criar a primeira)
- Cuidados de acessibilidade: `role="dialog"`, `aria-modal`, `aria-label`, `role="status"` nos toasts, foco automático em campos obrigatórios

## 🛠️ Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** (transições, flexbox, variáveis CSS)
- **JavaScript** (ES6+, vanilla — sem frameworks ou libs)
- **localStorage API** para persistência de dados
- **Drag and Drop API** nativa do navegador

## 📁 Estrutura do projeto

```
paraFazer-js/
├── index.html
├── app.js
└── styles/
    ├── app.css
    ├── styles.css
    └── notifications.css
```

## 🚀 Como rodar localmente

Por ser um projeto 100% estático (sem build, sem dependências), basta:

1. Clonar o repositório
   ```bash
   git clone https://github.com/nicoperes/paraFazer-js.git
   ```
2. Abrir o arquivo `index.html` no navegador
   — ou usar uma extensão como o **Live Server** (VS Code) para melhor experiência de desenvolvimento

## 🎯 O que pratiquei neste projeto

- Manipulação de DOM sem frameworks (criação dinâmica de elementos, event listeners)
- Gerenciamento de estado da aplicação em JavaScript puro
- Persistência de dados no navegador com `localStorage`
- Implementação de drag and drop nativo
- Criação de componentes reutilizáveis de UI (modal, toast) do zero
- Boas práticas de acessibilidade básica

## 📌 Possíveis melhorias futuras

- Filtros de tarefas (todas / pendentes / concluídas)
- Listas com sublistas
- Categorias ou tags para as tarefas
- Despertador com notificações push do browser para horários programados
- Refatoramento para REACT + TypeScript

## 👤 Autor

**Nicolas Peres**
[GitHub](https://github.com/nicoperes)

---

⭐ Se este projeto te ajudou de alguma forma, considere deixar uma estrela no repositório!
