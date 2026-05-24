# UniFECAF Flix API - Documentação Técnica

## 1. Visão Geral

A **UniFECAF Flix API** é uma aplicação backend desenvolvida em Node.js que fornece uma API REST para gerenciar e explorar um acervo de filmes. A arquitetura segue o padrão **Model-View-Controller (MVC)** combinado com princípios **REST (Representational State Transfer)**, garantindo código organizado, escalável e fácil de manter.

## 2. Arquitetura MVC + REST

### 2.1 Componentes Principais

A arquitetura foi dividida em três camadas bem definidas:

#### **Model (Camada de Dados)**
- **Responsabilidade**: Acesso e manipulação de dados no banco de dados
- **Tecnologia**: Drizzle ORM com MySQL/TiDB
- **Arquivo**: `server/db.ts`
- **Funções principais**:
  - `getAllFilmes()` - Retorna todos os filmes
  - `getFilmeById(id)` - Busca filme por ID
  - `searchFilmes(termo)` - Busca filmes por nome ou sinopse

#### **Controller (Camada de Lógica de Negócio)**
- **Responsabilidade**: Validação de entrada, processamento de requisições e tratamento de erros
- **Arquivo**: `server/controllers/filmeController.ts`
- **Funções principais**:
  - `listAllFilmes()` - Lista todos os filmes com validação
  - `getFilmeByIdController(id)` - Busca com validação de ID
  - `filterFilmesController(nome)` - Filtro com validação de parâmetros

#### **Router (Camada de Rotas)**
- **Responsabilidade**: Definição de endpoints REST e mapeamento para controllers
- **Arquivo**: `server/routes/filmeRoutes.ts`
- **Padrão**: Versionamento de API com prefixo `/v1/`

### 2.2 Fluxo de Requisição

```
Requisição HTTP
    ↓
Router (filmeRoutes.ts)
    ↓
Controller (filmeController.ts)
    ↓
Model (db.ts)
    ↓
Banco de Dados (MySQL/TiDB)
    ↓
Resposta JSON
```

## 3. Stack Tecnológico

### Backend
- **Node.js**: Runtime JavaScript para servidor
- **Express**: Framework web minimalista
- **TypeScript**: Tipagem estática para segurança
- **Drizzle ORM**: Acesso a dados com segurança de tipos

### Banco de Dados
- **MySQL/TiDB**: Banco de dados relacional
- **Tabela**: `filmes`
- **Campos**: id, titulo, sinopse, ano, genero, nota, createdAt, updatedAt

### Frontend
- **React 19**: Interface de usuário
- **Tailwind CSS 4**: Estilização
- **TypeScript**: Tipagem estática

### Testes
- **Vitest**: Framework de testes unitários
- **Mock/Vi**: Mocking de dependências

## 4. Endpoints REST

### 4.1 GET /v1/controle-filmes/filme

**Descrição**: Lista todos os filmes cadastrados no banco de dados.

**Método**: GET

**URL**: `/api/v1/controle-filmes/filme`

**Parâmetros**: Nenhum

**Resposta de Sucesso (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "titulo": "Inception",
      "sinopse": "Um ladrão que rouba segredos corporativos...",
      "ano": 2010,
      "genero": "Ficção Científica",
      "nota": 9,
      "createdAt": "2026-04-16T23:03:31.000Z",
      "updatedAt": "2026-04-16T23:03:31.000Z"
    }
  ],
  "error": null
}
```

**Status HTTP**: 200 OK

---

### 4.2 GET /v1/controle-filmes/filme/:id

**Descrição**: Busca um filme específico pelo seu ID.

**Método**: GET

**URL**: `/api/v1/controle-filmes/filme/{id}`

**Parâmetros**:
- `id` (path parameter): Número inteiro positivo identificando o filme

**Resposta de Sucesso (200)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "titulo": "Inception",
    "sinopse": "Um ladrão que rouba segredos corporativos...",
    "ano": 2010,
    "genero": "Ficção Científica",
    "nota": 9,
    "createdAt": "2026-04-16T23:03:31.000Z",
    "updatedAt": "2026-04-16T23:03:31.000Z"
  },
  "error": null
}
```

**Resposta de Erro - ID Inválido (400)**:
```json
{
  "success": false,
  "data": null,
  "error": "ID inválido. Deve ser um número positivo."
}
```

**Resposta de Erro - Não Encontrado (404)**:
```json
{
  "success": false,
  "data": null,
  "error": "Filme com ID 999 não encontrado."
}
```

**Status HTTP**: 200 OK (sucesso), 400 Bad Request (ID inválido), 404 Not Found (não encontrado)

---

### 4.3 GET /v1/controle-filmes/filtro/filme?nome=xxx

**Descrição**: Filtra filmes por nome ou parte do nome/sinopse.

**Método**: GET

**URL**: `/api/v1/controle-filmes/filtro/filme`

**Parâmetros Query**:
- `nome` (obrigatório): String com mínimo 2 caracteres para busca

**Resposta de Sucesso (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "titulo": "Inception",
      "sinopse": "Um ladrão que rouba segredos corporativos...",
      "ano": 2010,
      "genero": "Ficção Científica",
      "nota": 9,
      "createdAt": "2026-04-16T23:03:31.000Z",
      "updatedAt": "2026-04-16T23:03:31.000Z"
    }
  ],
  "error": null
}
```

**Resposta de Erro - Parâmetro Vazio (400)**:
```json
{
  "success": false,
  "data": null,
  "error": "Parâmetro 'nome' é obrigatório e não pode estar vazio."
}
```

**Resposta de Erro - Parâmetro Muito Curto (400)**:
```json
{
  "success": false,
  "data": null,
  "error": "Parâmetro 'nome' deve ter pelo menos 2 caracteres."
}
```

**Status HTTP**: 200 OK (sucesso), 400 Bad Request (parâmetro inválido)

---

## 5. Códigos de Status HTTP

| Código | Significado | Descrição |
|--------|-------------|-----------|
| 200 | OK | Requisição bem-sucedida, dados retornados corretamente |
| 400 | Bad Request | Parâmetros inválidos ou ausentes na requisição |
| 404 | Not Found | Recurso solicitado não encontrado no banco de dados |
| 500 | Internal Server Error | Erro interno do servidor durante o processamento |

---

## 6. Estrutura do Projeto

```
unifecaf-flix-api/
├── client/                          # Frontend React
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/              # Componentes React reutilizáveis
│   │   │   ├── ui/                  # shadcn/ui components
│   │   │   └── ErrorBoundary.tsx
│   │   ├── pages/
│   │   │   ├── FilmesExplorer.tsx   # Página de exploração de endpoints
│   │   │   ├── Documentation.tsx    # Página de documentação
│   │   │   ├── Home.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/                # React contexts
│   │   ├── hooks/                   # Custom hooks
│   │   ├── lib/                     # Utilitários
│   │   ├── App.tsx                  # Router principal
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Estilos globais
│   └── index.html
├── server/                          # Backend Node.js
│   ├── controllers/
│   │   ├── filmeController.ts       # Lógica de negócio para filmes
│   │   └── filmeController.test.ts  # Testes unitários
│   ├── routes/
│   │   └── filmeRoutes.ts           # Definição de rotas REST
│   ├── db.ts                        # Queries do banco de dados
│   ├── routers.ts                   # Router tRPC (não usado para filmes)
│   └── _core/
│       ├── index.ts                 # Servidor Express principal
│       ├── oauth.ts                 # Autenticação OAuth
│       ├── context.ts               # Contexto tRPC
│       ├── env.ts                   # Variáveis de ambiente
│       └── vite.ts                  # Integração Vite
├── drizzle/
│   ├── schema.ts                    # Definição de tabelas (Drizzle)
│   └── 0001_graceful_lucky_pierre.sql  # Migration SQL
├── scripts/
│   └── seed-db.mjs                  # Script para popular banco de dados
├── storage/                         # Helpers S3
├── shared/                          # Código compartilhado
├── package.json                     # Dependências e scripts
├── tsconfig.json                    # Configuração TypeScript
├── drizzle.config.ts                # Configuração Drizzle
├── vite.config.ts                   # Configuração Vite
├── vitest.config.ts                 # Configuração Vitest
├── DOCUMENTACAO.md                  # Este arquivo
└── todo.md                          # Rastreamento de tarefas
```

---

## 7. Banco de Dados

### 7.1 Tabela: filmes

| Campo | Tipo | Restrições | Descrição |
|-------|------|-----------|-----------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Identificador único |
| titulo | VARCHAR(255) | NOT NULL | Nome do filme |
| sinopse | TEXT | NOT NULL | Descrição do filme |
| ano | INT | NOT NULL | Ano de lançamento |
| genero | VARCHAR(100) | NOT NULL | Gênero do filme |
| nota | INT | NOT NULL | Avaliação de 0 a 10 |
| createdAt | TIMESTAMP | DEFAULT NOW() | Data de criação |
| updatedAt | TIMESTAMP | DEFAULT NOW(), ON UPDATE CURRENT_TIMESTAMP | Data de atualização |

### 7.2 Dados Iniciais

O banco de dados é populado com 10 filmes clássicos através do script `scripts/seed-db.mjs`:

1. Inception (2010, Ficção Científica, nota 9)
2. The Dark Knight (2008, Ação, nota 9)
3. Pulp Fiction (1994, Crime, nota 8)
4. Forrest Gump (1994, Drama, nota 8)
5. The Matrix (1999, Ficção Científica, nota 9)
6. Interstellar (2014, Ficção Científica, nota 9)
7. The Shawshank Redemption (1994, Drama, nota 9)
8. Gladiator (2000, Ação, nota 8)
9. The Godfather (1972, Crime, nota 9)
10. Avatar (2009, Ficção Científica, nota 8)

---

## 8. Boas Práticas Implementadas

### 8.1 Separação de Responsabilidades
- Controllers isolados da lógica de roteamento
- Models focados apenas em acesso a dados
- Routers definindo apenas mapeamento de endpoints

### 8.2 Validação de Entrada
- Todos os parâmetros são validados antes do processamento
- Mensagens de erro claras e específicas
- Tratamento de casos extremos (valores vazios, inválidos, etc.)

### 8.3 Tratamento de Erros Padronizado
- Resposta JSON consistente com campos `success`, `data` e `error`
- Status HTTP corretos para cada situação
- Logging de erros no servidor

### 8.4 Versionamento de API
- Endpoints com prefixo `/v1/` para futuras versões
- Facilita manutenção e evolução sem quebrar clientes

### 8.5 Testes Unitários
- Cobertura de testes com Vitest para controllers
- Mocking de dependências para isolamento
- Testes de casos de sucesso e erro

### 8.6 Tipagem TypeScript
- Código totalmente tipado para segurança em tempo de desenvolvimento
- Interfaces definidas para respostas de API
- Tipos genéricos para flexibilidade

### 8.7 Interface Web Interativa
- Explorador visual de endpoints
- Abas para diferentes operações
- Visualização de resultados em cards elegantes
- Documentação integrada na interface

---

## 9. Como Executar

### 9.1 Instalação de Dependências
```bash
pnpm install
```

### 9.2 Configurar Variáveis de Ambiente
Certifique-se de que `DATABASE_URL` está configurada com a string de conexão do banco de dados.

### 9.3 Executar Migrations
```bash
pnpm drizzle-kit generate
# Aplicar migration via Management UI ou CLI
```

### 9.4 Popular Banco de Dados
```bash
node scripts/seed-db.mjs
```

### 9.5 Iniciar Servidor de Desenvolvimento
```bash
pnpm dev
```

O servidor estará disponível em `http://localhost:3000`

### 9.6 Executar Testes
```bash
pnpm test
```

---

## 10. Exemplos de Uso

### 10.1 Listar Todos os Filmes
```bash
curl http://localhost:3000/api/v1/controle-filmes/filme
```

### 10.2 Buscar Filme por ID
```bash
curl http://localhost:3000/api/v1/controle-filmes/filme/1
```

### 10.3 Filtrar Filmes
```bash
curl "http://localhost:3000/api/v1/controle-filmes/filtro/filme?nome=Inception"
```

---

## 11. Conclusão

A UniFECAF Flix API demonstra a aplicação prática de arquitetura MVC e padrões REST em uma aplicação Node.js moderna. O código está organizado, bem testado e documentado, facilitando futuras manutenções e expansões.
