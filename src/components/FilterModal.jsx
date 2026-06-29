function FilterModal({
  isOpen,
  onClose,
  filters,
  setFilters,
}) {
  if (!isOpen) return null;

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const resetFilters = () => {
    setFilters({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-lg p-6 w-[90%] max-w-md">

        <h2 className="text-xl font-bold mb-4">
          Filter Users
        </h2>

        <div className="space-y-4">

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={filters.firstName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={filters.lastName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="text"
            name="email"
            placeholder="Email"
            value={filters.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={filters.department}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Reset
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Apply
          </button>

        </div>

      </div>

    </div>
  );
}

export default FilterModal;