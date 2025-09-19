const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1 && !isLoading) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && !isLoading) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageInput = (e) => {
    if (e.key === "Enter") {
      const newPage = parseInt(e.target.value);
      if (newPage >= 1 && newPage <= totalPages && !isLoading) {
        onPageChange(newPage);
      }
      e.target.value = "";
    }
  };

  return (
    <div className="flex items-center justify-between mt-4">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1 || isLoading}
        className={`px-4 py-2 rounded-md ${
          currentPage === 1 || isLoading
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        Anterior
      </button>

      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-700">
          Página <span className="font-medium">{currentPage}</span> de{" "}
          <span className="font-medium">{totalPages}</span>
        </span>

        <div className="flex items-center">
          <span className="text-sm mr-2">Ir a:</span>
          <input
            type="number"
            min="1"
            max={totalPages}
            onKeyDown={handlePageInput}
            disabled={isLoading}
            className="w-16 px-2 py-1 border rounded-md text-sm disabled:opacity-50"
            placeholder="#"
          />
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages || isLoading}
        className={`px-4 py-2 rounded-md ${
          currentPage === totalPages || isLoading
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }`}
      >
        Siguiente
      </button>
    </div>
  );
};

export default PaginationControls;
