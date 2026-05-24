import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  AlertCircle,
  Film,
  Search,
  Code,
  BookOpen,
  Play,
} from "lucide-react";

interface Filme {
  id: number;
  titulo: string;
  sinopse: string;
  ano: number;
  genero: string;
  nota: number;
}

interface ApiResponse {
  success: boolean;
  data?: Filme[];
  error?: string;
}

export default function FilmesExplorer() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("listar");
  const [selectedFilmeId, setSelectedFilmeId] = useState("");
  const [responseData, setResponseData] = useState<ApiResponse | null>(null);

  const apiBaseUrl = "/api/v1/controle-filmes";

  const fetchAllFilmes = async () => {
    setLoading(true);
    setError(null);
    setResponseData(null);
    try {
      const response = await fetch(`${apiBaseUrl}/filme`);
      const data: ApiResponse = await response.json();
      setResponseData(data);
      if (data.success && data.data) {
        setFilmes(data.data);
      } else {
        setError(data.error || "Erro ao listar filmes");
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMsg);
      setResponseData({
        success: false,
        error: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFilmeById = async () => {
    if (!selectedFilmeId.trim()) {
      setError("Por favor, insira um ID válido");
      return;
    }

    setLoading(true);
    setError(null);
    setResponseData(null);
    try {
      const response = await fetch(
        `${apiBaseUrl}/filme/${selectedFilmeId}`
      );
      const data: ApiResponse = await response.json();
      setResponseData(data);
      if (data.success && data.data) {
        setFilmes(Array.isArray(data.data) ? data.data : [data.data]);
      } else {
        setError(data.error || "Filme não encontrado");
        setFilmes([]);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMsg);
      setResponseData({
        success: false,
        error: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  const searchFilmes = async () => {
    if (!searchTerm.trim()) {
      setError("Por favor, insira um termo de busca");
      return;
    }

    setLoading(true);
    setError(null);
    setResponseData(null);
    try {
      const response = await fetch(
        `${apiBaseUrl}/filtro/filme?nome=${encodeURIComponent(searchTerm)}`
      );
      const data: ApiResponse = await response.json();
      setResponseData(data);
      if (data.success && data.data) {
        setFilmes(data.data);
      } else {
        setError(data.error || "Nenhum filme encontrado");
        setFilmes([]);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMsg);
      setResponseData({
        success: false,
        error: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Film className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl font-bold text-white">UniFECAF Flix API</h1>
          </div>
          <p className="text-slate-400 text-lg">
            Explorador interativo de endpoints REST
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3 bg-slate-800 border border-slate-700">
                <TabsTrigger
                  value="listar"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-black"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Listar Todos
                </TabsTrigger>
                <TabsTrigger
                  value="buscar"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-black"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Buscar por ID
                </TabsTrigger>
                <TabsTrigger
                  value="filtrar"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-black"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Filtrar
                </TabsTrigger>
              </TabsList>

              {/* Tab: Listar Todos */}
              <TabsContent value="listar" className="space-y-4 mt-6">
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    GET /v1/controle-filmes/filme
                  </h3>
                  <p className="text-slate-300 mb-6">
                    Lista todos os filmes cadastrados no banco de dados.
                  </p>
                  <Button
                    onClick={fetchAllFilmes}
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                  >
                    {loading ? "Carregando..." : "Executar Requisição"}
                  </Button>
                </Card>
              </TabsContent>

              {/* Tab: Buscar por ID */}
              <TabsContent value="buscar" className="space-y-4 mt-6">
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    GET /v1/controle-filmes/filme/:id
                  </h3>
                  <p className="text-slate-300 mb-6">
                    Busca um filme específico pelo seu ID.
                  </p>
                  <div className="space-y-4">
                    <Input
                      type="number"
                      placeholder="Insira o ID do filme (ex: 1)"
                      value={selectedFilmeId}
                      onChange={(e) => setSelectedFilmeId(e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                    />
                    <Button
                      onClick={fetchFilmeById}
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                    >
                      {loading ? "Carregando..." : "Buscar Filme"}
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* Tab: Filtrar */}
              <TabsContent value="filtrar" className="space-y-4 mt-6">
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    GET /v1/controle-filmes/filtro/filme?nome=xxx
                  </h3>
                  <p className="text-slate-300 mb-6">
                    Filtra filmes por nome ou parte do nome/sinopse.
                  </p>
                  <div className="space-y-4">
                    <Input
                      type="text"
                      placeholder="Insira um termo de busca (ex: Inception)"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") searchFilmes();
                      }}
                      className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                    />
                    <Button
                      onClick={searchFilmes}
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                    >
                      {loading ? "Buscando..." : "Filtrar Filmes"}
                    </Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Resultados */}
            <div className="mt-8 space-y-4">
              {error && (
                <Card className="bg-red-900/20 border-red-700 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-red-300">Erro</h4>
                      <p className="text-red-200 text-sm">{error}</p>
                    </div>
                  </div>
                </Card>
              )}

              {filmes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white">
                    Resultados ({filmes.length})
                  </h3>
                  {filmes.map((filme) => (
                    <Card
                      key={filme.id}
                      className="bg-slate-800 border-slate-700 p-4 hover:border-amber-500 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold text-amber-400">
                          {filme.titulo}
                        </h4>
                        <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                          ⭐ {filme.nota}/10
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm mb-3">
                        {filme.sinopse}
                      </p>
                      <div className="flex gap-4 text-xs text-slate-500">
                        <span>📅 {filme.ano}</span>
                        <span>🎬 {filme.genero}</span>
                        <span>🆔 ID: {filme.id}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Documentação */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700 p-6 sticky top-8">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-semibold text-white">
                  Documentação
                </h3>
              </div>

              <div className="space-y-6 text-sm">
                <div>
                  <h4 className="font-semibold text-amber-400 mb-2">
                    Endpoints Disponíveis
                  </h4>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start gap-2">
                      <Code className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>GET</strong> /v1/controle-filmes/filme
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Code className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>GET</strong> /v1/controle-filmes/filme/:id
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Code className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>GET</strong> /v1/controle-filmes/filtro/filme
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <h4 className="font-semibold text-amber-400 mb-2">
                    Status HTTP
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-xs">
                    <li>
                      <span className="text-green-400 font-bold">200</span> -
                      Sucesso
                    </li>
                    <li>
                      <span className="text-yellow-400 font-bold">400</span> -
                      Requisição inválida
                    </li>
                    <li>
                      <span className="text-red-400 font-bold">404</span> - Não
                      encontrado
                    </li>
                    <li>
                      <span className="text-red-600 font-bold">500</span> - Erro
                      do servidor
                    </li>
                  </ul>
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <h4 className="font-semibold text-amber-400 mb-2">
                    Campos de Filme
                  </h4>
                  <ul className="space-y-1 text-slate-300 text-xs">
                    <li>
                      <strong>id</strong> - Identificador único
                    </li>
                    <li>
                      <strong>titulo</strong> - Nome do filme
                    </li>
                    <li>
                      <strong>sinopse</strong> - Descrição
                    </li>
                    <li>
                      <strong>ano</strong> - Ano de lançamento
                    </li>
                    <li>
                      <strong>genero</strong> - Gênero do filme
                    </li>
                    <li>
                      <strong>nota</strong> - Avaliação (0-10)
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
