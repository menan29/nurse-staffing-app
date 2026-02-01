import { useState } from "react";


export default function AddNurseForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    experience: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email) return;
    onAdd({ ...form, id: Date.now() });
    setForm({
      name: "",
      email: "",
      phone: "",
      department: "",
      experience: "",
    });
  };

  return (
    <div className="mt-6 bg-teal-50 border border-teal-200 rounded-2xl p-6">
      <h4 className="font-semibold mb-4">Add New Nurse</h4>

      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter nurse name"
          className="input"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="nurse@hospital.com"
          className="input"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="input"
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          className="input"
        />
        <input
          type="number"
          name="experience"
          value={form.experience}
          onChange={handleChange}
          placeholder="0"
          className="input"
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleSubmit}
          className="bg-teal-500 text-white px-6 py-2 rounded-lg"
        >
          Add Nurse
        </button>
        <button className="border px-6 py-2 rounded-lg text-gray-600">
          Cancel
        </button>
      </div>
    </div>
  );
}

