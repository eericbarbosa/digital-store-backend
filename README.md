# Digital Store - Projeto Back-End

API REST desenvolvida em **Node.js**, **Express** e **SQLite** seguindo o padrão **MVC** para gerenciamento de produtos da Digital Store.

## Endpoints da API (`/api/products`)
- `GET /api/products` — Lista todos os produtos cadastrados.
- `GET /api/products/:id` — Retorna os detalhes de um produto específico.
- `POST /api/products` — Cadastra um novo produto (`name`, `category`, `brand`, `price`).
- `PUT /api/products/:id` — Atualiza os dados de um produto existente.
- `DELETE /api/products/:id` — Remove um produto pelo ID.

## Como executar localmente
1. Clone o repositório:
   ```bash
   git clone [https://github.com/eericbarbosa/digital-store-backend.git](https://github.com/eericbarbosa/digital-store-backend.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd digital-store-backend
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm run dev
   ```