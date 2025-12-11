# Support Tickets API

Uma API simples em Node.js para gerenciar tickets de suporte. Este projeto foi criado como um estudo para praticar Node.js e conceitos de APIs RESTful.

## Features

- Criar tickets de suporte
- Listar todos os tickets
- Atualizar detalhes de um ticket
- Fechar tickets com uma solução

## API Endpoints

- `POST /tickets` - Cria um novo ticket
- `GET /tickets` - Lista todos os tickets
- `PUT /tickets/:id` - Atualiza os tickets
- `PATCH /tickets/:id/close` - Fecha o tickets com solução

## Tecnoligias

- Node.js
- Módulo nativo HTTP
- Sistema de arquivos (File System) para persistência de dados
- JSON como formato de armazenamento

## Como começar

1. Clone o repositorio
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm start
   ```

## Estrutura do Projeto

```
src/
├── controllers/    # Controladores de rotas
├── database/      # Gerenciamento do banco de dados
├── middlewares/   # Middlewares das requisições
├── routes/        # Definições de rotas
└── utils/         # Funções utilitárias
```
