import { getAllFilmes, getFilmeById, searchFilmes } from "../db";

/**
 * Controller para gerenciar operações de filmes
 * Segue o padrão MVC com lógica de negócio centralizada
 */

export interface ApiResponse<T> {
  success: boolean;
  status: number;
  data?: T;
  error?: string;
}

/**
 * Listar todos os filmes
 */
export async function listAllFilmes(): Promise<ApiResponse<any>> {
  try {
    const filmes = await getAllFilmes();
    return {
      success: true,
      status: 200,
      data: filmes,
    };
  } catch (error) {
    console.error("[FilmeController] Error listing filmes:", error);
    return {
      success: false,
      status: 500,
      error: "Erro ao listar filmes. Tente novamente mais tarde.",
    };
  }
}

/**
 * Buscar filme por ID
 */
export async function getFilmeByIdController(
  id: number
): Promise<ApiResponse<any>> {
  try {
    if (!id || id <= 0) {
      return {
        success: false,
        status: 400,
        error: "ID inválido. Deve ser um número positivo.",
      };
    }

    const filme = await getFilmeById(id);

    if (!filme) {
      return {
        success: false,
        status: 404,
        error: `Filme com ID ${id} não encontrado.`,
      };
    }

    return {
      success: true,
      status: 200,
      data: filme,
    };
  } catch (error) {
    console.error("[FilmeController] Error getting filme by id:", error);
    return {
      success: false,
      status: 500,
      error: "Erro ao buscar filme. Tente novamente mais tarde.",
    };
  }
}

/**
 * Filtrar filmes por nome ou sinopse
 */
export async function filterFilmesController(
  nome: string
): Promise<ApiResponse<any>> {
  try {
    if (!nome || nome.trim().length === 0) {
      return {
        success: false,
        status: 400,
        error: "Parâmetro 'nome' é obrigatório e não pode estar vazio.",
      };
    }

    if (nome.trim().length < 2) {
      return {
        success: false,
        status: 400,
        error: "Parâmetro 'nome' deve ter pelo menos 2 caracteres.",
      };
    }

    const filmes = await searchFilmes(nome.trim());

    return {
      success: true,
      status: 200,
      data: filmes,
    };
  } catch (error) {
    console.error("[FilmeController] Error filtering filmes:", error);
    return {
      success: false,
      status: 500,
      error: "Erro ao filtrar filmes. Tente novamente mais tarde.",
    };
  }
}
