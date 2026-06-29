import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import FilterModal from "./components/FilterModal";
import UserForm from "./components/UserForm";
import Loader from "./components/Loader";

import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "./api/userService";

import { mapUsers } from "./utils/helpers";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();

      const mappedUsers = mapUsers(response.data);
      setUsers(mappedUsers);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveUser = async (user) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, user);

        const updatedUser = {
          ...editingUser,
          ...user,
        };

        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingUser.id ? updatedUser : u
          )
        );

        toast.success("User Updated");
      } else {
        await addUser(user);

        const newUser = {
          ...user,
          id: Date.now(),
        };

        setUsers((prev) => [newUser, ...prev]);

        toast.success("User Added");
      }

      setShowForm(false);
      setEditingUser(null);
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);

      setUsers((prev) =>
        prev.filter((user) => user.id !== id)
      );

      toast.success("User Deleted");
    } catch {
      toast.error("Delete Failed");
    }
  };

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    return (
      (user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)) &&
      user.firstName
        .toLowerCase()
        .includes(filters.firstName.toLowerCase()) &&
      user.lastName
        .toLowerCase()
        .includes(filters.lastName.toLowerCase()) &&
      user.email
        .toLowerCase()
        .includes(filters.email.toLowerCase()) &&
      user.department
        .toLowerCase()
        .includes(filters.department.toLowerCase())
    );
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const valueA = a[sortField].toLowerCase();
    const valueB = b[sortField].toLowerCase();

    return sortOrder === "asc"
      ? valueA.localeCompare(valueB)
      : valueB.localeCompare(valueA);
  });

  const totalPages = Math.ceil(sortedUsers.length / pageSize);

  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">

        <Header
          sortField={sortField}
          setSortField={setSortField}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          onAddUser={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        />

        {loading && <Loader />}

        {error && (
          <p className="text-red-500">{error}</p>
        )}

        {!loading && !error && (
          <>
            <p className="font-semibold mb-4">
              Total Users : {filteredUsers.length}
            </p>

            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

              <SearchBar
                search={search}
                setSearch={setSearch}
              />

              <button
                onClick={() => setShowFilter(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Filters
              </button>

            </div>

            <UserTable
              users={paginatedUsers}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />

            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              pageSize={pageSize}
              setPageSize={setPageSize}
              totalPages={totalPages}
            />
          </>
        )}

        <FilterModal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          filters={filters}
          setFilters={setFilters}
        />

        <UserForm
          isOpen={showForm}
          onClose={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
          onSave={handleSaveUser}
          editingUser={editingUser}
        />

      </div>
    </div>
  );
}

export default App;