function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr className="border-t hover:bg-gray-50">
      <td className="px-6 py-4">{user.id}</td>

      <td className="px-6 py-4">
        {user.firstName}
      </td>

      <td className="px-6 py-4">
        {user.lastName}
      </td>

      <td className="px-6 py-4">
        {user.email}
      </td>

      <td className="px-6 py-4">
        {user.department}
      </td>

      <td className="px-6 py-4 text-center">
        <button
          onClick={() => onEdit(user)}
          className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(user.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default UserRow;