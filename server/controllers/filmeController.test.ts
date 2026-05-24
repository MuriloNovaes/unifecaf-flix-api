import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  listAllFilmes,
  getFilmeByIdController,
  filterFilmesController,
} from "./filmeController";
import * as db from "../db";

vi.mock("../db");

describe("FilmeController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("listAllFilmes", () => {
    it("deve retornar lista de filmes com status 200", async () => {
      const mockFilmes = [
        {
          id: 1,
          titulo: "Inception",
          sinopse: "Um ladrão que rouba segredos",
          ano: 2010,
          genero: "Ficção Científica",
          nota: 9,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          titulo: "The Dark Knight",
          sinopse: "Batman enfrenta o Coringa",
          ano: 2008,
          genero: "Ação",
          nota: 9,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(db.getAllFilmes).mockResolvedValue(mockFilmes);

      const result = await listAllFilmes();

      expect(result.success).toBe(true);
      expect(result.status).toBe(200);
      expect(result.data).toEqual(mockFilmes);
      expect(result.error).toBeUndefined();
    });

    it("deve retornar erro 500 quando ocorre exceção", async () => {
      vi.mocked(db.getAllFilmes).mockRejectedValue(
        new Error("Database error")
      );

      const result = await listAllFilmes();

      expect(result.success).toBe(false);
      expect(result.status).toBe(500);
      expect(result.error).toBeDefined();
      expect(result.data).toBeUndefined();
    });
  });

  describe("getFilmeByIdController", () => {
    it("deve retornar filme quando encontrado", async () => {
      const mockFilme = {
        id: 1,
        titulo: "Inception",
        sinopse: "Um ladrão que rouba segredos",
        ano: 2010,
        genero: "Ficção Científica",
        nota: 9,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(db.getFilmeById).mockResolvedValue(mockFilme);

      const result = await getFilmeByIdController(1);

      expect(result.success).toBe(true);
      expect(result.status).toBe(200);
      expect(result.data).toEqual(mockFilme);
      expect(result.error).toBeUndefined();
    });

    it("deve retornar erro 404 quando filme não encontrado", async () => {
      vi.mocked(db.getFilmeById).mockResolvedValue(undefined);

      const result = await getFilmeByIdController(999);

      expect(result.success).toBe(false);
      expect(result.status).toBe(404);
      expect(result.error).toContain("não encontrado");
      expect(result.data).toBeUndefined();
    });

    it("deve retornar erro 400 para ID inválido", async () => {
      const result = await getFilmeByIdController(-1);

      expect(result.success).toBe(false);
      expect(result.status).toBe(400);
      expect(result.error).toContain("ID inválido");
      expect(result.data).toBeUndefined();
    });

    it("deve retornar erro 500 quando ocorre exceção", async () => {
      vi.mocked(db.getFilmeById).mockRejectedValue(
        new Error("Database error")
      );

      const result = await getFilmeByIdController(1);

      expect(result.success).toBe(false);
      expect(result.status).toBe(500);
      expect(result.error).toBeDefined();
      expect(result.data).toBeUndefined();
    });
  });

  describe("filterFilmesController", () => {
    it("deve retornar filmes filtrados", async () => {
      const mockFilmes = [
        {
          id: 1,
          titulo: "Inception",
          sinopse: "Um ladrão que rouba segredos",
          ano: 2010,
          genero: "Ficção Científica",
          nota: 9,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(db.searchFilmes).mockResolvedValue(mockFilmes);

      const result = await filterFilmesController("Inception");

      expect(result.success).toBe(true);
      expect(result.status).toBe(200);
      expect(result.data).toEqual(mockFilmes);
      expect(result.error).toBeUndefined();
    });

    it("deve retornar erro 400 quando nome está vazio", async () => {
      const result = await filterFilmesController("");

      expect(result.success).toBe(false);
      expect(result.status).toBe(400);
      expect(result.error).toContain("obrigatório");
      expect(result.data).toBeUndefined();
    });

    it("deve retornar erro 400 quando nome tem menos de 2 caracteres", async () => {
      const result = await filterFilmesController("a");

      expect(result.success).toBe(false);
      expect(result.status).toBe(400);
      expect(result.error).toContain("2 caracteres");
      expect(result.data).toBeUndefined();
    });

    it("deve retornar erro 500 quando ocorre exceção", async () => {
      vi.mocked(db.searchFilmes).mockRejectedValue(
        new Error("Database error")
      );

      const result = await filterFilmesController("test");

      expect(result.success).toBe(false);
      expect(result.status).toBe(500);
      expect(result.error).toBeDefined();
      expect(result.data).toBeUndefined();
    });
  });
});
