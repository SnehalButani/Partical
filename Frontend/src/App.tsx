import { useEffect, useState } from "react";
import { TextInput } from "./component/Input";
import { Dropdown } from "./component/Dropdown";
import { ProductTable } from "./component/ProductTable";
import { Pagination } from "./component/Pagination";
import { ConfirmModal } from "./component/ConfirmModal";
import UpdateProductModal from "./component/UpdateProductModal";
import useProduct from "./hooks/useProduct";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editProductData, setEditProductData] = useState<any>(null);
  const [modelType, setModelType] = useState<"edit" | null>(null);
  const [searchTimeout, setSearchTimeout] = useState<any>(null);
  const { loading, products, getProducts, categories, getCategories, getProductById, deleteProduct, editProduct } = useProduct();

  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    getProducts({
      search,
      category,
      page,
      limit: 10,
    });
  }, [category, page]);

  const handleEdit = async (id: string) => {
    const product = await getProductById(id);
    setEditProductData(product?.payload?.data);
    setModelType("edit");
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    if (searchTimeout) clearTimeout(searchTimeout);
    const timeout = setTimeout(() => {
      getProducts({ search: value, category, page, limit: 10 });
    }, 700);
    setSearchTimeout(timeout);
  };

  const handleUpdate = async (id: string, data: any) => {
    await editProduct(id, data);
    setModelType(null);
    getProducts({ search, category, page, limit: 10 });
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;
    await deleteProduct(confirmDeleteId);
    setConfirmDeleteId(null);
    getProducts({ search, category, page, limit: 10 });
  };

  return (
    <div className="p-5 max-w-5xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <TextInput
          label="Search"
          value={search}
          onChange={handleSearch}
          placeholder="Search products..."
        />

        <Dropdown
          label="Category"
          value={category}
          onChange={(val) => {
            setCategory(val);
            setPage(1);
          }}
          options={categories || []}
        />
      </div>

      {/* Table */}
      <ProductTable
        products={products?.data}
        onEdit={(product) => handleEdit(product._id)}
        onDelete={(id) => setConfirmDeleteId(id)}
      />

      {/* Pagination */}
      <Pagination
        page={page}
        totalPages={products?.totalPages}
        onChange={setPage}
      />

      {/* Confirm Delete */}
      <ConfirmModal
        open={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        loading={loading === "delete-product"}
      />

      {/* Update Edit Modal */}
      <UpdateProductModal
        open={modelType === "edit"}
        onClose={() => setModelType(null)}
        product={editProductData}
        onUpdate={handleUpdate}
        categories={categories || []}
        loading={loading === "update-product"}
      />
    </div>
  );
}
