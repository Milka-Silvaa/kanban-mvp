# Kanban MVP — React + Go

Pequeno sistema Kanban com três colunas fixas: **A Fazer**, **Em Progresso** e **Concluídas**.

## Estrutura

```text
/backend
  main.go
  handlers.go
  models.go

/frontend
  package.json
  index.html
  vite.config.js
  src/
    App.jsx
    main.jsx
    styles.css

/docs
  user-flow.png
  data-flow.png
```

## Requisitos

- Go 1.20+
- Node.js 18+

## Como rodar

### Backend

```bash
cd backend
go run .
```

A API ficará disponível em `http://localhost:8080`.

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## API REST

| Método | Endpoint | Função |
|---|---|---|
| GET | `/tasks` | Lista tarefas |
| POST | `/tasks` | Cria tarefa |
| PUT | `/tasks/:id` | Atualiza tarefa |
| DELETE | `/tasks/:id` | Exclui tarefa |

Exemplo de tarefa:

```json
{
  "title": "Implementar login",
  "description": "Criar tela e validação",
  "status": "todo"
}
```

Status aceitos: `todo`, `progress`, `done`.

## Decisões técnicas

- **React + Vite:** estrutura enxuta para o frontend do MVP.
- **Go + net/http:** evita dependências desnecessárias no backend.
- **REST:** separação clara entre interface e API.
- **Armazenamento em memória:** atende ao escopo mínimo e simplifica a execução local.
- **CORS:** configurado para permitir o frontend local em `http://localhost:5173`.
- **Estado do frontend:** `useState` e `useEffect`, suficientes para o tamanho do MVP.
- **Feedback visual:** estados de carregamento, salvamento e erro.

## Limitações conhecidas

- Os dados são perdidos quando o backend é reiniciado.
- Não há autenticação/autorização.
- Não há testes automatizados.
- A movimentação usa um seletor em cada card, em vez de drag-and-drop.
- O CORS está restrito ao endereço padrão do Vite.

## Melhorias futuras

- Persistência em SQLite/PostgreSQL ou arquivo JSON.
- Drag-and-drop entre colunas.
- Filtros, busca e ordenação.
- Testes unitários e de integração.
- Autenticação de usuários.
- Paginação caso o volume de tarefas cresça.
- Deploy automatizado com CI/CD.

## Documentação

O User Flow obrigatório está em `docs/user-flow.png`. O fluxo de dados opcional está em `docs/data-flow.png`.
