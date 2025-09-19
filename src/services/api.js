import axios from "axios";

// Mock API con JSONPlaceholder
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// Simular delay para ver mejor la carga
const simulateDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  // Obtener datos paginados
  async getPaginatedData(page = 1, limit = 10) {
    await simulateDelay(500); // Simular delay de red

    try {
      const response = await axios.get(
        `${API_BASE_URL}/posts?_page=${page}&_limit=${limit}`
      );

      // JSONPlaceholder no devuelve el total de páginas, así que lo simulamos
      const totalCount = 100; // Asumimos que hay 100 elementos en total
      const totalPages = Math.ceil(totalCount / limit);

      return {
        data: response.data,
        currentPage: page,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      };
    } catch (error) {
      throw new Error("Error al cargar los datos: " + error.message);
    }
  },

  // Obtener datos para scroll infinito
  async getInfiniteData(page = 1, limit = 10) {
    await simulateDelay(800); // Simular delay de red

    try {
      const response = await axios.get(
        `${API_BASE_URL}/posts?_page=${page}&_limit=${limit}`
      );

      // Determinar si hay más páginas (asumiendo 100 elementos)
      const hasMore = page < 10; // 10 páginas de 10 elementos cada una

      return {
        data: response.data,
        nextPage: hasMore ? page + 1 : null,
        currentPage: page,
      };
    } catch (error) {
      throw new Error("Error al cargar más datos: " + error.message);
    }
  },
};
