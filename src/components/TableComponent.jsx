import { useState, useEffect } from "react";
import { useTableStore } from "../stores/useTableStore";
import { api } from "../services/api";
import PaginationControls from "./PaginationControls";
import InfiniteScrollTable from "./InfiniteScrollTable";

const TableComponent = () => {
  const { currentPage, setCurrentPage, viewMode, setViewMode } =
    useTableStore();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paginationInfo, setPaginationInfo] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  });

  // Cargar datos para paginación clásica
  const loadPaginatedData = async (page = currentPage) => {
    if (viewMode !== "pagination") return;

    setLoading(true);
    setError(null);

    try {
      const result = await api.getPaginatedData(page);
      setData(result.data);
      setPaginationInfo({
        currentPage: result.currentPage,
        totalPages: result.totalPages,
        hasNext: result.hasNext,
        hasPrev: result.hasPrev,
      });
      setCurrentPage(result.currentPage); // Esta línea actualiza correctamente el store
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (viewMode === "pagination") {
      loadPaginatedData();
    }
  }, [viewMode]);

  const handlePageChange = (newPage) => {
    if (viewMode === "pagination") {
      loadPaginatedData(newPage);
    }
  };

  const toggleViewMode = () => {
    const newMode = viewMode === "pagination" ? "infinite" : "pagination";
    setViewMode(newMode);
    // Reiniciar a página 1 al cambiar de modo
    if (newMode === "pagination") {
      setCurrentPage(1);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tabla Dinámica</h1>

      <div className="mb-4">
        <button
          onClick={toggleViewMode}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Cambiar a{" "}
          {viewMode === "pagination" ? "Scroll Infinito" : "Paginación Clásica"}
        </button>
      </div>

      {viewMode === "pagination" ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Título
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contenido
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading && (
                  <tr>
                    <td colSpan="3" className="px-6 py-4 text-center">
                      <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                      </div>
                    </td>
                  </tr>
                )}

                {!loading &&
                  data.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {item.body.substring(0, 60)}...
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {error && (
            <div className="my-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          {!loading && data.length === 0 && !error && (
            <div className="my-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
              No hay datos disponibles
            </div>
          )}

          <PaginationControls
            currentPage={paginationInfo.currentPage}
            totalPages={paginationInfo.totalPages}
            onPageChange={handlePageChange}
            isLoading={loading}
          />
        </>
      ) : (
        <InfiniteScrollTable />
      )}
    </div>
  );
};

export default TableComponent;
