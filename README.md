# Projeto Produtos - Backend + Frontend

Projeto simples com Node.js, Express e MySQL (mysql2). API para listar e cadastrar músicas e interface HTML básica.

Instalação e execução

- Abra um terminal na pasta `backend`

```bash
npm install
```

- Configure as variáveis de ambiente se necessário (opcional): `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`
- Inicie o servidor

```bash
npm start
```

O servidor roda por padrão em `http://localhost:3000`.

Endpoints

- `GET /musicas` → lista todas as músicas
- `POST /musicas` → cadastra nova música (JSON: `nome`, `genero`, `artista`)

Frontend

Abra `http://localhost:3000/list.html` para ver a lista e `http://localhost:3000/create.html` para cadastrar.

Estrutura

- backend/
- frontend/
