export default function NurseCard({ nurse }) {
  const deptColor = {
    ICU: "bg-red-100 text-red-600",
    Ward: "bg-blue-100 text-blue-600",
    OPD: "bg-green-100 text-green-600",
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm p-5">
      <div className="flex justify-between items-start">
        <h4 className="font-semibold text-gray-800">{nurse.name}</h4>
        <div className="flex gap-2 text-sm text-blue-500">
          ✏️
          <span className="text-red-500">🗑️</span>
        </div>
      </div>

      <span
        className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
          deptColor[nurse.department]
        }`}
      >
        {nurse.department}
      </span>

      <div className="mt-3 text-sm text-gray-600 space-y-1">
        <p>📧 {nurse.email}</p>
        <p>📞 {nurse.phone}</p>
        <p>👤 {nurse.experience} years experience</p>
      </div>

      <button className="w-full mt-4 bg-red-50 text-red-500 py-2 rounded-lg text-sm">
        Deactivate
      </button>
    </div>
  );
}
