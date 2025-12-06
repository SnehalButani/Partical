import React from "react";

export interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
}

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  onEdit,
  onDelete,
}) => (
  <div className="overflow-x-auto rounded-lg shadow-sm">
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100 text-left text-sm font-medium">
          <th className="p-3 border">Name</th>
          <th className="p-3 border">Price</th>
          <th className="p-3 border">Category</th>
          <th className="p-3 border text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {products?.length === 0 && (
          <tr>
            <td className="p-3 text-center text-gray-500" colSpan={4}>
              No products found
            </td>
          </tr>
        )}

        {products?.map((product) => (
          <tr key={product._id} className="text-sm border-b hover:bg-gray-50">
            <td className="p-3 border">{product.name}</td>
            <td className="p-3 border">₹{product.price}</td>
            <td className="p-3 border">{product.category}</td>

            <td className="p-3 border text-center flex gap-2 justify-center">
              <button
                onClick={() => onEdit(product)}
                className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(product._id)}
                className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
