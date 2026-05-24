# UniFECAF Flix API

Uma API REST elegante e moderna para gerenciar um acervo de filmes, desenvolvida com Node.js, Express, TypeScript e MySQL.

## 🎬 Características

- **API REST Completa**: 3 endpoints principais para listar, buscar e filtrar filmes
- **Arquitetura MVC**: Separação clara de responsabilidades entre Model, Controller e Router
- **Banco de Dados Relacional**: MySQL/TiDB com Drizzle ORM
- **Interface Web Interativa**: Explorador visual de endpoints com documentação integrada
- **Testes Unitários**: Cobertura com Vitest para controllers
- **Tipagem TypeScript**: Código totalmente tipado para segurança
- **Status HTTP Corretos**: Tratamento padronizado de erros (200, 400, 404, 500)

## 🚀 Quick Start

### Instalação
```bash
pnpm install
```

### Configuração
Certifique-se de que a variável de ambiente `DATABASE_URL` está configurada.

### Popular Banco de Dados
```bash
node scripts/seed-db.mjs
```

### Iniciar Servidor
```bash
pnpm dev
```

Acesse a interface em `http://localhost:3000`

## 📚 Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/v1/controle-filmes/filme` | Lista todos os filmes |
| GET | `/api/v1/controle-filmes/filme/:id` | Busca filme por ID |
| GET | `/api/v1/controle-filmes/filtro/filme?nome=xxx` | Filtra filmes por nome |

## 🏗️ Arquitetura

```
Request → Router → Controller → Model → Database
                ↓
            Response JSON
```

- **Router** (`server/routes/filmeRoutes.ts`): Define endpoints REST
- **Controller** (`server/controllers/filmeController.ts`): Lógica de negócio e validação
- **Model** (`server/db.ts`): Acesso a dados com Drizzle ORM

## 🧪 Testes

```bash
pnpm test
```

Todos os controllers possuem testes unitários com Vitest.

## 📖 Documentação

Veja `DOCUMENTACAO.md` para documentação técnica completa sobre:
- Arquitetura MVC + REST
- Especificação de endpoints
- Estrutura do banco de dados
- Boas práticas implementadas

## 🎨 Interface Web

A aplicação inclui uma interface web elegante com:
- **Explorador de Endpoints**: Teste os 3 endpoints principais
- **Visualizador de Resultados**: Veja os dados em cards formatados
- **Documentação Integrada**: Referência de endpoints e status HTTP
- **Tema Escuro Sofisticado**: Design refinado com cores âmbar e cinza

## 📦 Stack Tecnológico

### Backend
- Node.js
- Express
- TypeScript
- Drizzle ORM

### Frontend
- React 19
- Tailwind CSS 4
- shadcn/ui

### Banco de Dados
- MySQL/TiDB

### Testes
- Vitest

## 📝 Estrutura de Pastas

```
unifecaf-flix-api/
├── client/              # Frontend React
├── server/              # Backend Node.js
├── drizzle/             # Schema e migrations
├── scripts/             # Scripts utilitários
├── DOCUMENTACAO.md      # Documentação técnica
└── README.md            # Este arquivo
```

## 🔍 Exemplos de Uso

### Listar Todos os Filmes
```bash
curl http://localhost:3000/api/v1/controle-filmes/filme
```

### Buscar Filme por ID
```bash
curl http://localhost:3000/api/v1/controle-filmes/filme/1
```

### Filtrar Filmes
```bash
curl "http://localhost:3000/api/v1/controle-filmes/filtro/filme?nome=Inception"
```

## ✨ Dados Iniciais

O banco é populado com 10 filmes clássicos:
- Inception
- The Dark Knight
- Pulp Fiction
- Forrest Gump
- The Matrix
- Interstellar
- The Shawshank Redemption
- Gladiator
- The Godfather
- Avatar

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido como trabalho acadêmico para UniFECAF.
