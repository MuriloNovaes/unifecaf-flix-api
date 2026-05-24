# UniFECAF Flix API - TODO

## Banco de Dados
- [x] Criar schema Drizzle para tabela de filmes (id, titulo, sinopse, ano, genero, nota)
- [x] Executar script SQL para popular banco de dados com filmes
- [x] Validar dados no banco de dados

## Camada Model (Drizzle ORM)
- [x] Implementar tipos e queries de filmes no db.ts

## Camada Controller
- [x] Implementar controller para listar todos os filmes
- [x] Implementar controller para buscar filme por ID
- [x] Implementar controller para filtrar filmes por nome/sinopse
- [x] Validar e padronizar retorno de erros (404, 500)

## Camada Router (REST)
- [x] Implementar rota GET /v1/controle-filmes/filme (listar todos)
- [x] Implementar rota GET /v1/controle-filmes/filme/:id (buscar por ID)
- [x] Implementar rota GET /v1/controle-filmes/filtro/filme?nome=xxx (filtrar)
- [x] Validar status HTTP corretos em todos os endpoints

## Interface Web
- [x] Criar layout elegante e sofisticado
- [x] Implementar seção de exploração de endpoints
- [x] Criar visualizador interativo de filmes
- [x] Implementar formulário de busca/filtro
- [x] Adicionar seção de documentação técnica
- [x] Integrar testes visuais dos endpoints

## Testes
- [x] Testar endpoint de listar filmes
- [x] Testar endpoint de buscar por ID
- [x] Testar endpoint de filtro
- [x] Validar mensagens de erro padronizadas
- [x] Validar status HTTP corretos
- [x] Executar testes unitários com Vitest (11 testes passando)

## Documentação
- [x] Criar documento técnico (PDF/MD) sobre arquitetura MVC+REST
- [x] Documentar endpoints e parâmetros
- [x] Documentar estrutura de pastas do projeto
- [x] Criar README.md com guia rápido
- [x] Criar DOCUMENTACAO.md com especificação completa
