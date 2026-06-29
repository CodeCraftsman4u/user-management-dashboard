import { useEffect, useState } from "react";
import { validateUser } from "../utils/validators";
import { DEPARTMENTS } from "../utils/constants";

function UserForm({
  isOpen,
  onClose,
  onSave,
  editingUser,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setFormData(editingUser);
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });
    }
  }, [editingUser]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateUser(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-lg p-6 w-[90%] max-w-lg">

        <h2 className="text-2xl font-bold mb-5">
          {editingUser ? "Edit User" : "Add User"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.firstName}</p>

          <input
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.lastName}</p>

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.email}</p>

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full border rounded p-2"
          >
            <option value="">Select Department</option>

            {DEPARTMENTS.map((dept) => (
              <option
                key={dept}
                value={dept}
              >
                {dept}
              </option>
            ))}

          </select>

          <p className="text-red-500 text-sm">
            {errors.department}
          </p>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default UserForm;