import { useEffect, useState } from "react";
import axios from "axios";
import { FiEye, FiSearch, FiX } from "react-icons/fi";
import DashboardLayout from "../components/DashboardLayout";

const formatPrice = (price) => {
  const amount = Number(price);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
    : "—";
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/data/products.json");
        if (!Array.isArray(response.data)) {
          throw new Error("Product data must be an array.");
        }
        setProducts(response.data);
      } catch {
        setError("Products could not be loaded. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const searchTerm = search.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    [product.name, product.category, product._id]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm),
  );

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
            <p className="mt-1 text-sm text-gray-500">
              Browse and manage your product catalog.
            </p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <FiSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-medium text-gray-900">All products</h2>
            <span className="text-sm text-gray-500">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-200 text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Category
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">
                    Inventory
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                      Loading products...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="5" className="px-5 py-12 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : filteredProducts.length ? (
                  filteredProducts.map((product, index) => (
                    <tr
                      key={product._id ?? product.id ?? index}
                      className="text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name ?? "Product"}
                            className="h-12 w-12 shrink-0 rounded-lg bg-gray-100 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900">
                              {product.name ?? "Unnamed product"}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              ID: {product._id ?? product.id ?? "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                          {product.category ?? "Uncategorized"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        {Number(product.stock) > 0 ? (
                          <span className="text-gray-700">
                            {product.stock} in stock
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                            Out of stock
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          aria-label={`View ${product.name ?? "product"} details`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                          <FiEye aria-hidden="true" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                      {searchTerm
                        ? "No products match your search."
                        : "No products found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h2 id="product-details-title" className="text-lg font-semibold text-gray-900">
                  Product details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  ID: {selectedProduct._id ?? selectedProduct.id ?? "—"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name ?? "Product"}
                className="mb-5 h-52 w-full rounded-xl bg-gray-100 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedProduct.name ?? "Unnamed product"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {selectedProduct.description ?? "No description available."}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 text-sm">
                <div>
                  <dt className="text-gray-500">Category</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {selectedProduct.category ?? "Uncategorized"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Price</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {formatPrice(selectedProduct.price)}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Inventory</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {selectedProduct.stock ?? 0} in stock
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Products;
