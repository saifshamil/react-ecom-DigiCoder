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

const formatDate = (date) => {
  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(parsedDate);
};

const User = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("/data/users.json");
        if (!Array.isArray(response.data)) {
          throw new Error("User data must be an array.");
        }
        setUsers(response.data);
      } catch {
        setError("Customers could not be loaded. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const searchTerm = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.phone, user.shippingAddress?.city]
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
            <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage customer accounts and order activity.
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
              placeholder="Search customers..."
              aria-label="Search customers"
              className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-medium text-gray-900">All customers</h2>
            <span className="text-sm text-gray-500">
              {filteredUsers.length}{" "}
              {filteredUsers.length === 1 ? "customer" : "customers"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Customer
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Phone
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Location
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">
                    Orders
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">
                    Total spent
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center text-gray-500">
                      Loading customers...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : filteredUsers.length ? (
                  filteredUsers.map((user, index) => (
                    <tr
                      key={user._id ?? user.id ?? index}
                      className="text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={user.image}
                            alt=""
                            className="h-11 w-11 shrink-0 rounded-full bg-gray-100 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900">
                              {user.name ?? "Unnamed customer"}
                            </p>
                            <p className="mt-1 max-w-56 truncate text-xs text-gray-500">
                              {user.email ?? "No email provided"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        {user.phone ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span className="text-gray-900">
                          {user.shippingAddress?.city ?? "—"}
                        </span>
                        {user.shippingAddress?.country && (
                          <span className="text-gray-500">
                            ,{" "}
                            {user.shippingAddress.country}
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        {user.totalOrders ?? 0}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-medium text-gray-900">
                        {formatPrice(user.totalSpent)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                            user.status?.toLowerCase() === "active"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {user.status ?? "Unknown"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedUser(user)}
                          aria-label={`View ${user.name ?? "customer"} details`}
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
                    <td colSpan="7" className="px-5 py-12 text-center text-gray-500">
                      {searchTerm
                        ? "No customers match your search."
                        : "No customers found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h2
                  id="customer-details-title"
                  className="text-lg font-semibold text-gray-900"
                >
                  Customer details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Customer ID: {selectedUser._id ?? selectedUser.id ?? "—"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                aria-label="Close customer details"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <img
                  src={selectedUser.image}
                  alt=""
                  className="h-16 w-16 rounded-full bg-gray-100 object-cover"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-semibold text-gray-900">
                    {selectedUser.name ?? "Unnamed customer"}
                  </h3>
                  <p className="truncate text-sm text-gray-500">
                    {selectedUser.email ?? "No email provided"}
                  </p>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 text-sm">
                <div>
                  <dt className="text-gray-500">Phone</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {selectedUser.phone ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Status</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {selectedUser.status ?? "Unknown"}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Total orders</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {selectedUser.totalOrders ?? 0}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Total spent</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {formatPrice(selectedUser.totalSpent)}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-gray-500">Shipping address</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {[
                      selectedUser.shippingAddress?.line1,
                      selectedUser.shippingAddress?.city,
                      selectedUser.shippingAddress?.state,
                      selectedUser.shippingAddress?.postalCode,
                      selectedUser.shippingAddress?.country,
                    ]
                      .filter(Boolean)
                      .join(", ") || "—"}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-gray-500">Last order</dt>
                  <dd className="mt-1 font-medium text-gray-900">
                    {formatDate(selectedUser.lastOrderDate)}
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

export default User;
