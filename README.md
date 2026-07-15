# Node NoSQL

API REST simples desenvolvida com **Node.js**, **Express** e **MongoDB**, utilizando **Mongoose** para manipulação dos dados.

## Sobre o projeto

Este projeto tem como objetivo demonstrar uma aplicação backend básica com banco de dados NoSQL, permitindo realizar operações de cadastro, listagem, atualização e remoção de usuários.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Nodemon

## Funcionalidades

- Criar usuário
- Listar usuários
- Atualizar usuário
- Deletar usuário
- Conexão com banco de dados MongoDB

## Estrutura do projeto

```text
.
├── config/
│   └── db.js
├── controllers/
│   └── userController.js
├── models/
│   └── user.js
├── requests/
│   └── test.rest
├── routes/
│   └── userRoutes.js
│   package.json
│── README.md
└── server.js
```


## Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js
- npm
- MongoDB

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/ariel-marquess/node-nosql.git
```

2. Acesse a pasta do projeto:

```bash
cd node-nosql
```

3. Instale as dependências:

```bash
npm i express mongoose && npm i nodemon --save-dev
```

4. Certifique-se de que o MongoDB está em execução localmente.

5. Inicie o servidor:

```bash
npm run dev
```

O servidor será iniciado em:

```http request
http://localhost:3000
```

## Banco de dados

A aplicação utiliza MongoDB local, conectado ao banco:

```text
mongodb://localhost:27017/db_nosql
```

#### Teste a partir do arquivo **test.rest** no diretório **requests**