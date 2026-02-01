"use client";

import Link from 'next/link';
import {
  Activity,
  Bed,
  Building2,
  CalendarDays,
  CheckCircle,
  ClipboardList,
  Clock,
  FileText,
  Heart,
  LayoutDashboard,
  Stethoscope,
  UserCog,
  UserPlus,
  Users
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* welcome part */}
      <div className="bg-teal-500 p-5 text-white rounded-xl mb-5">
        <div className="flex items-center gap-3">
          <Stethoscope className="w-8 h-8" />
          <div>
            <h1 className="font-semibold text-2xl">Welcome to Admin Dashboard</h1>
            <p className="text-sm">
              Manage all your nurse staffing operations efficiently.
            </p>
          </div>
        </div>
      </div>


{/* nav part */}

<div className="flex flex-wrap gap-4 bg-white p-5 rounded-xl shadow-md w-full hover:shadow-lg mb-5">
  <Link href="/test_dashboard">
    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors">
      <LayoutDashboard className="w-4 h-4" />
      <span className="text-sm font-medium">Overview</span>
    </button>
  </Link>

  <Link href="/nurses">
    <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
      <Users className="w-4 h-4" />
      <span className="text-sm">Nurses</span>
    </button>
  </Link>

  <Link href="/requests"> 
    <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
      <FileText className="w-4 h-4" />
      <span className="text-sm">Requests</span>
    </button>
  </Link>
</div>

      {/* cards */}
      <div className="flex flex-wrap gap-6 mb-6 w-full">
        <Card title="Active Nurses" value="8" icon={<Users className="w-6 h-6 text-teal-500" />} bgColor="bg-teal-50" />
        <Card title="Pending Requests" value="5" icon={<Clock className="w-6 h-6 text-amber-500" />} bgColor="bg-amber-50" />
        <Card title="Completed" value="0" icon={<CheckCircle className="w-6 h-6 text-green-500" />} bgColor="bg-green-50" />
        <Card title="Total Assignments" value="0" icon={<ClipboardList className="w-6 h-6 text-blue-500" />} bgColor="bg-blue-50" />
      </div>

      <div className="flex flex-wrap gap-6">

        {/* table */}
        <div className="bg-white p-6 rounded-xl shadow flex-1 min-w-[300px] hover:shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-teal-500" />
            <h2 className="font-semibold">Nurses by Department</h2>
          </div>

          <Progress label="ICU" count="3 nurses" percent="60%" color="bg-red-500" icon={<Heart className="w-4 h-4 text-red-500" />} />
          <Progress label="Ward" count="3 nurses" percent="60%" color="bg-blue-500" icon={<Bed className="w-4 h-4 text-blue-500" />} />
          <Progress label="OPD" count="2 nurses" percent="50%" color="bg-green-500" icon={<Stethoscope className="w-4 h-4 text-green-500" />} />
        </div>

        {/* requests */}
        <div className="bg-white p-6 rounded-xl shadow flex-1 min-w-[300px] hover:shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-teal-500" />
            <h2 className="font-semibold">Recent Requests</h2>
          </div>

          <Request hospital="City General Hospital" details="ICU • Morning • 3 nurses" icon={<Heart className="w-4 h-4 text-red-500" />} />
          <Request hospital="St. Mary Medical Center" details="Ward • Evening • 3 nurses" icon={<Bed className="w-4 h-4 text-blue-500" />} />
          <Request hospital="Metropolitan Health Institute" details="OPD • Morning • 2 nurses" icon={<Stethoscope className="w-4 h-4 text-green-500" />} />
        </div>
      </div>

      {/* quick actions */}
      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <div className="flex items-center gap-2 mb-4">
          <UserCog className="w-5 h-5 text-teal-500" />
          <h2 className="font-semibold">Quick Actions</h2>
        </div>

        <div className="flex flex-wrap gap-4">
          <Action title="Add New Nurse" desc="Register a new nurse in the system" icon={<UserPlus className="w-5 h-5 text-teal-500" />} />
          <Action title="Process Requests" desc="Assign nurses to pending requests" icon={<ClipboardList className="w-5 h-5 text-amber-500" />} />
          <Action title="View Schedule" desc="Check daily assignments" icon={<CalendarDays className="w-5 h-5 text-blue-500" />} />
        </div>
      </div>
    </div>
  );
}

/* components */
function Card({ title, value, icon, bgColor }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow flex-1 min-w-[200px] hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`${bgColor} p-3 rounded-lg`}>{icon}</div>
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
        </div>
      </div>
    </div>
  );
}

function Progress({ label, count, percent, color, icon }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-medium">{label}</span>
        </div>
        <span className="text-gray-500">{count}</span>
      </div>
      <div className="w-full bg-gray-200 h-2 rounded-full">
        <div className={`${color} h-2 rounded-full`} style={{ width: percent }} />
      </div>
    </div>
  );
}

function Request({ hospital, details, icon }) {
  return (
    <div className="flex justify-between items-center mb-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="bg-gray-100 p-2 rounded-lg">{icon}</div>
        <div>
          <p className="font-medium">{hospital}</p>
          <p className="text-sm text-gray-500">{details}</p>
        </div>
      </div>
      <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-medium">
        Pending
      </span>
    </div>
  );
}

function Action({ title, desc, icon }) {
  return (
    <div className="border rounded-lg p-4 hover:bg-gray-50 hover:border-teal-200 cursor-pointer flex-1 min-w-[220px] transition-all group">
      <div className="flex items-start gap-3">
        <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-teal-50 transition-colors">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>
      </div>
    </div>
  );
}
