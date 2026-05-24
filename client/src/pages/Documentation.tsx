import { Card } from "@/components/ui/card";
import { BookOpen, Code, Database, Layers, FileJson } from "lucide-react";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl font-bold text-white">
              Documentação Técnica
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Arquitetura MVC + REST da UniFECAF Flix API
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Arquitetura MVC */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Layers className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">
                Arquitetura MVC + REST
              </h2>
            </div>
            <div className="space-y-4 text-slate-300">
              <p>
                A UniFECAF Flix API foi desenvolvida seguindo o padrão{" "}
                <strong>Model-View-Controller (MVC)</strong> combinado com
                princípios <strong>REST (Representational State Transfer)</strong>
                . Esta arquitetura garante código organizado, escalável e fácil
                de manter.
              </p>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-amber-400 mb-3">
                  Componentes da Arquitetura:
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-green-400 font-bold">•</span>
                    <span>
                      <strong>Model:</strong> Camada de dados com Drizzle ORM
                      para acesso ao MySQL
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-400 font-bold">•</span>
                    <span>
                      <strong>Controller:</strong> Lógica de negócio e validação
                      de requisições
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-400 font-bold">•</span>
                    <span>
                      <strong>Router:</strong> Rotas REST com padrão de
                      versionamento (/v1/)
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Tecnologias */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">
                Stack Tecnológico
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-amber-400 mb-2">Backend</h3>
                <ul className="space-y-1 text-sm text-slate-300">
                  <li>• Node.js (Runtime JavaScript)</li>
                  <li>• Express (Framework Web)</li>
                  <li>• TypeScript (Tipagem estática)</li>
                  <li>• Drizzle ORM (Acesso a dados)</li>
                </ul>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-amber-400 mb-2">Banco de Dados</h3>
                <ul className="space-y-1 text-sm text-slate-300">
                  <li>• MySQL/TiDB (Banco relacional)</li>
                  <li>• Tabela: filmes</li>
                  <li>• Campos: id, titulo, sinopse, ano, genero, nota</li>
                  <li>• Índices primários otimizados</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Endpoints */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileJson className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">Endpoints REST</h2>
            </div>

            <div className="space-y-4">
              {/* Endpoint 1 */}
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                    GET
                  </span>
                  <code className="text-amber-400 font-mono">
                    /v1/controle-filmes/filme
                  </code>
                </div>
                <p className="text-slate-300 text-sm mb-3">
                  Lista todos os filmes cadastrados no banco de dados.
                </p>
                <div className="text-xs text-slate-400">
                  <strong>Status esperado:</strong> 200 (OK)
                </div>
              </div>

              {/* Endpoint 2 */}
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                    GET
                  </span>
                  <code className="text-amber-400 font-mono">
                    /v1/controle-filmes/filme/:id
                  </code>
                </div>
                <p className="text-slate-300 text-sm mb-3">
                  Busca um filme específico pelo seu ID.
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>
                    <strong>Parâmetro:</strong> id (número inteiro positivo)
                  </div>
                  <div>
                    <strong>Status esperado:</strong> 200 (OK), 400 (ID inválido),
                    404 (Não encontrado)
                  </div>
                </div>
              </div>

              {/* Endpoint 3 */}
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                    GET
                  </span>
                  <code className="text-amber-400 font-mono">
                    /v1/controle-filmes/filtro/filme?nome=xxx
                  </code>
                </div>
                <p className="text-slate-300 text-sm mb-3">
                  Filtra filmes por nome ou parte do nome/sinopse.
                </p>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>
                    <strong>Query Parameter:</strong> nome (string, mínimo 2
                    caracteres)
                  </div>
                  <div>
                    <strong>Status esperado:</strong> 200 (OK), 400 (Parâmetro
                    inválido)
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Estrutura de Pastas */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">
                Estrutura do Projeto
              </h2>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 font-mono text-xs text-slate-300 overflow-x-auto">
              <pre>{`unifecaf-flix-api/
├── client/                    # Frontend React
│   └── src/
│       ├── pages/
│       │   └── FilmesExplorer.tsx    # Interface de exploração
│       └── App.tsx
├── server/                    # Backend Node.js
│   ├── controllers/
│   │   └── filmeController.ts       # Lógica de negócio
│   ├── routes/
│   │   └── filmeRoutes.ts           # Definição de rotas
│   ├── db.ts                        # Queries do banco
│   └── _core/
│       └── index.ts                 # Servidor Express
├── drizzle/
│   ├── schema.ts              # Definição de tabelas
│   └── migrations/            # Histórico de mudanças
├── scripts/
│   └── seed-db.mjs            # Script para popular BD
└── package.json               # Dependências`}</pre>
            </div>
          </Card>

          {/* Status HTTP */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Códigos de Status HTTP
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                <div className="font-bold text-green-400 mb-2">200 OK</div>
                <p className="text-sm text-slate-300">
                  Requisição bem-sucedida. Dados retornados corretamente.
                </p>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
                <div className="font-bold text-yellow-400 mb-2">400 Bad Request</div>
                <p className="text-sm text-slate-300">
                  Parâmetros inválidos ou ausentes na requisição.
                </p>
              </div>
              <div className="bg-orange-900/20 border border-orange-700 rounded-lg p-4">
                <div className="font-bold text-orange-400 mb-2">404 Not Found</div>
                <p className="text-sm text-slate-300">
                  Recurso solicitado não encontrado no banco de dados.
                </p>
              </div>
              <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                <div className="font-bold text-red-400 mb-2">500 Server Error</div>
                <p className="text-sm text-slate-300">
                  Erro interno do servidor durante o processamento.
                </p>
              </div>
            </div>
          </Card>

          {/* Boas Práticas */}
          <Card className="bg-slate-800 border-slate-700 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Boas Práticas Implementadas
            </h2>
            <ul className="space-y-3 text-slate-300">
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Separação de responsabilidades:</strong> Controllers
                  isolados da lógica de roteamento
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Validação de entrada:</strong> Todos os parâmetros são
                  validados antes do processamento
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Tratamento de erros:</strong> Mensagens padronizadas e
                  status HTTP corretos
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Versionamento de API:</strong> Endpoints com prefixo
                  /v1/ para futuras versões
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Testes unitários:</strong> Cobertura de testes com
                  Vitest para controllers
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 font-bold">✓</span>
                <span>
                  <strong>Tipagem TypeScript:</strong> Código totalmente tipado
                  para segurança
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
