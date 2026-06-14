# 🎬 UniFECAF Flix API

API REST desenvolvida em **Node.js**, seguindo o padrão **MVC (Model–View–Controller)** e utilizando **MySQL** como banco de dados relacional.  
Este projeto foi criado como atividade acadêmica com o objetivo de demonstrar domínio prático no desenvolvimento back-end, organização de código, uso do padrão REST e persistência de dados.

---

## 📌 Tecnologias Utilizadas

- Node.js  
- Express  
- MySQL  
- Docker / Docker Compose  
- mysql2  
- dotenv  
- Postman (para testes)

---

## 🧱 Arquitetura do Projeto

O projeto segue a arquitetura **MVC**, com separação clara de responsabilidades:

src/
├── config/ # Configuração do banco de dados
├── models/ # Acesso aos dados (SQL)
├── controllers/ # Regras de negócio
├── routes/ # Definição das rotas
├── app.js # Configuração do Express
└── server.js # Inicialização do servidor

yaml

---

## 🗄️ Banco de Dados

O banco de dados utilizado é **MySQL**, executado via **Docker**, garantindo um ambiente padronizado e fácil de executar.

O script SQL está disponível em:

database/schema.sql

yaml
Esse script é responsável por:
- Criar o banco de dados
- Criar a tabela `filmes`
- Inserir dados de exemplo

Ao subir o Docker, o script é executado automaticamente.

---

## 🔗 Endpoints da API

### 1️⃣ Listar todos os filmes
GET /v1/controle-filmes/filme

graphql
### 2️⃣ Buscar filme por ID
GET /v1/controle-filmes/filme/:id

graphql

### 3️⃣ Filtrar filmes por nome ou sinopse
GET /v1/controle-filmes/filtro/filme?nome=xxx

yaml

Todos os endpoints retornam **status HTTP adequados** (`200`, `400`, `404`, `500`).

---

## ▶️ Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Docker e Docker Compose

---

### 1️⃣ Subir o banco de dados MySQL
Na raiz do projeto, execute:

```
docker compose up -d
Esse comando irá:

Subir o MySQL

Criar o banco de dados

Executar o script SQL automaticamente

2️⃣ Configurar variáveis de ambiente
Crie o arquivo .env a partir do exemplo:

cp .env.example .env
3️⃣ Instalar dependências e iniciar a API
npm install
npm run dev
A API ficará disponível em:

arduino
http://localhost:3000
🧪 Como Testar a API
Os testes podem ser realizados utilizando Postman, Insomnia ou diretamente via terminal com curl.

📍 Base URL
arduino
http://localhost:3000
▶️ Teste 1 — Listar todos os filmes
Requisição:

GET /v1/controle-filmes/filme
Exemplo com curl:

curl http://localhost:3000/v1/controle-filmes/filme
Resultado esperado:

Status 200 OK

Retorno em JSON contendo a lista de filmes

▶️ Teste 2 — Buscar filme por ID
Requisição:

GET /v1/controle-filmes/filme/1
Exemplo com curl:

curl http://localhost:3000/v1/controle-filmes/filme/1
Resultado esperado:

Status 200 OK se o filme existir

Status 404 Not Found se o ID não existir

▶️ Teste 3 — Filtrar filmes por nome ou sinopse
Requisição:

GET /v1/controle-filmes/filtro/filme?nome=matrix
Exemplo com curl:

curl "http://localhost:3000/v1/controle-filmes/filtro/filme?nome=matrix"
Resultado esperado:

Status 200 OK

Lista de filmes compatíveis com o termo informado

⚠️ Observações
Certifique-se de que o MySQL esteja em execução via Docker antes de testar

Caso a API não consiga se conectar ao banco, será retornado status 500

📦 Entrega Acadêmica
Este projeto contempla:

API REST funcional em Node.js

Arquitetura MVC

Banco de dados MySQL

Script SQL

Testes via Postman

Código organizado e documentado

👨‍💻 Autor
Juarez Barra Nova Junior
Curso: Análise e Desenvolvimento de Sistemas
Instituição: UniFECAF
