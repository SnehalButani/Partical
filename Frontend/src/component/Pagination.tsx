import React from "react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
}) => (
  <div className="flex justify-center items-center gap-3 py-4">
    <button
      disabled={page === 1}
      onClick={() => onChange(page - 1)}
      className={`px-3 py-1 rounded-lg border ${
        page === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
      }`}
    >
      Prev
    </button>

    <span className="font-medium">
      Page {page} / {totalPages}
    </span>

    <button
      disabled={page === totalPages}
      onClick={() => onChange(page + 1)}
      className={`px-3 py-1 rounded-lg border ${
        page === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
      }`}
    >
      Next
    </button>
  </div>
);
