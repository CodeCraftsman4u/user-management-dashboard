function Header({
  sortField,
  setSortField,
  sortOrder,
  setSortOrder,
  onAddUser,
}) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
      <h1 className="text-3xl font-bold text-gray-800">
        User Management Dashboard
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="email">Email</option>
          <option value="department">Department</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>

        <button
          onClick={onAddUser}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Add User
        </button>
      </div>
    </div>
  );
}

export default Header;