"use client";

import { useState } from "react";
import Link from "next/link"; 
import NurseCard from "@/components/nurse-components/NurseCard";


export default function NursesPage() {
  const [activeTab, setActiveTab] = useState("nurses");

  const [nurses, setNurses] = useState([]);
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

  const handleAddNurse = () => {
    if (!form.name || !form.email || !form.phone || !form.department) {
      alert("Please fill all required fields");
      return;
    }

    const newNurse = {
      id: Date.now(),
      ...form,
    };

    setNurses((prev) => [...prev, newNurse]);

    setForm({
      name: "",
      email: "",
      phone: "",
      department: "",
      experience: "",
    });
  };

  const handleCancel = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      department: "",
      experience: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Navbar */}
      <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="font-bold text-lg text-gray-900">NextEra Code</h1>
          <p className="text-sm text-gray-500">Healthcare Staffing</p>
        </div>
        <button className="bg-red-100 text-red-500 px-4 py-2 rounded-lg text-sm">
          Logout
        </button>
      </div>

      {/* Welcome Banner */}
      <div className="px-6 py-6">
        <div className="bg-linear-to-r from-teal-500 to-cyan-500 text-white rounded-2xl p-6 shadow">
          <h2 className="text-2xl font-bold">Welcome to Admin Dashboard</h2>
          <p className="text-sm mt-1">
            Manage your nurse staffing operations efficiently
          </p>
        </div>
      </div>

      {/* Tabs Section with Navigation Links */}
      <div className="px-6">
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="flex border-b">
            {[
              { id: "overview", label: "Overview", path: "/test_dashboard" },
              { id: "nurses", label: "Nurses", path: "/nurses" },
              { id: "requests", label: "Requests", path: "/requests" }, 
              { id: "schedule", label: "Daily Schedule", path: "#" },
            ].map((tab) => (
              <Link key={tab.id} href={tab.path} className="contents">
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 text-sm font-medium border-b-2 transition ${
                    activeTab === tab.id
                      ? "border-teal-500 text-teal-600"
                      : "border-transparent text-gray-500 hover:text-teal-500"
                  }`}
                >
                  {tab.label}
                </button>
              </Link>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">

            {/* Nurses Tab Content */}
            {activeTab === "nurses" && (
              <>
                <div className="mb-6">
                  <h3 className="font-semibold text-lg">Nurse Management</h3>
                  <p className="text-sm text-gray-500">
                    {nurses.length} active nurses • {nurses.length} total
                  </p>
                </div>

                {/* Add Nurse Form */}
                <div className="bg-teal-50 p-6 rounded-2xl border border-teal-200">
                  <h3 className="font-semibold mb-4 text-lg">Add New Nurse</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="input" />
                    <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="input" />
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="Contact Number" className="input" />
                    <input name="department" value={form.department} onChange={handleChange} placeholder="Department (ICU, Ward, OPD)" className="input" />
                    <input name="experience" value={form.experience} onChange={handleChange} placeholder="Years of Experience" className="input" type="number" />
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button onClick={handleAddNurse} className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition">
                      Add Nurse
                    </button>
                    <button onClick={handleCancel} className="border px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
                      Cancel
                    </button>
                  </div>
                </div>

                {/* Nurse Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                  {nurses.map((nurse) => (
                    <NurseCard key={nurse.id} nurse={nurse} />
                  ))}
                </div>
              </>
            )}

            {/* Placeholder for other sections */}
            {activeTab !== "nurses" && (
              <div className="text-gray-500 text-center py-20">
                <p className="text-lg font-medium">Loading {activeTab} section...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .input {
          border: 1px solid #e5e7eb;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
          width: 100%;
        }
        .input:focus {
          border-color: #14b8a6;
          box-shadow: 0 0 0 2px rgba(20, 184, 166, 0.3);
        }
      `}</style>
    </div>
  );
}