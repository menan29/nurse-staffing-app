"use client";
import React, { useState } from 'react';
import { LayoutDashboard, Users, ClipboardList, Calendar, LogOut, Building2, Clock, CalendarDays, User, Phone, Heart, UserCheck } from 'lucide-react';

const ImprovedAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('requests');

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans">
      
      {/* Top Header with Logo and Logout */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#00BBA7] to-[#0092B8] rounded-lg flex items-center justify-center">
            <Heart className="text-white" size={24} fill="white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#101828]">NextEra Code</h1>
            <p className="text-xs text-[#6A7282]">Healthcare Staffing</p>
          </div>
        </div>
        <button className="text-[#DC2626] hover:text-[#B91C1C] font-medium text-sm flex items-center gap-2 transition-colors">
          <LogOut size={18} />
          Logout
        </button>
      </header>

      {/* Main Content Container */}
      <div className="flex flex-col items-center p-8">
        
        {/* Hero Section */}
        <div className="w-full max-w-[958px] h-[132px] rounded-[24px] p-8 mb-8 flex flex-col justify-center gap-2
                        bg-gradient-to-br from-[#00BBA7] to-[#0092B8] shadow-lg">
          <h2 className="text-white text-3xl font-bold">Welcome to Admin Dashboard</h2>
          <p className="text-[#F0FDFA] text-base opacity-90">Manage your nurse staffing operations efficiently</p>
        </div>

        {/* Main Container Section */}
        <div className="w-full max-w-[958px] bg-white border border-[#E5E7EB] rounded-[24px] shadow-md overflow-hidden">
          
          {/* Navigation Tabs */}
          <nav className="h-[62px] border-b border-gray-200 flex items-center px-6">
            <div className="flex gap-8">
              <TabItem 
                icon={<LayoutDashboard size={20}/>} 
                label="Overview" 
                active={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
              />
              <TabItem 
                icon={<Users size={20}/>} 
                label="Nurses" 
                active={activeTab === 'nurses'}
                onClick={() => setActiveTab('nurses')}
              />
              <TabItem 
                icon={<ClipboardList size={20}/>} 
                label="Requests" 
                active={activeTab === 'requests'}
                onClick={() => setActiveTab('requests')}
              />
              <TabItem 
                icon={<Calendar size={20}/>} 
                label="Daily Schedule" 
                active={activeTab === 'schedule'}
                onClick={() => setActiveTab('schedule')}
              />
            </div>
          </nav>

          {/* Request Management Area */}
          <div className="p-8 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-[#101828]">Request Management</h3>
                <p className="text-sm text-[#6A7282] mt-1">5 pending • 0 completed</p>
              </div>
              
              {/* Toggle Buttons */}
              <div className="flex bg-[#F3F4F6] p-1 rounded-xl">
                <button className="bg-white px-5 py-2.5 rounded-lg text-[#009689] font-semibold shadow-sm text-sm transition-all">
                  Pending (5)
                </button>
                <button className="px-5 py-2.5 text-[#6A7282] font-semibold text-sm hover:text-[#101828] transition-all">
                  Completed (0)
                </button>
              </div>
            </div>

            {/* Hospital Request Cards */}
            <div className="flex flex-col gap-5">
              <RequestCard 
                hospital="City General Hospital" 
                dept="ICU" 
                shift="Morning" 
                date="1/22/2026"
                needed="2"
                current="0"
                submittedDate="1/21/2026"
                contactName="Dr. Amanda Smith"
                contactPhone="+1 (555) 1001"
              />
              
              <RequestCard 
                hospital="St. Mary Medical Center" 
                dept="Ward" 
                shift="Evening" 
                date="1/22/2026"
                needed="3"
                current="0"
                submittedDate="1/21/2026"
                contactName="Nurse Coordinator"
                contactPhone="+1 (555) 1002"
              />
              
              <RequestCard 
                hospital="Metropolitan Health Institute" 
                dept="OPD" 
                shift="Morning" 
                date="1/23/2026"
                needed="2"
                current="0"
                submittedDate="1/21/2026"
                contactName="Dr. James Brown"
                contactPhone="+1 (555) 1003"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for Tabs
const TabItem = ({ icon, label, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 h-full cursor-pointer border-b-2 transition-all
    ${active 
      ? 'border-[#00BBA7] text-[#009689] bg-[#F0FDFA]' 
      : 'border-transparent text-[#6A7282] hover:text-[#101828] hover:bg-gray-50'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </div>
);

// Sub-component for Hospital Cards
const RequestCard = ({ 
  hospital, 
  dept, 
  shift, 
  date, 
  needed, 
  current, 
  submittedDate,
  contactName,
  contactPhone 
}) => {
  const progress = (parseInt(current) / parseInt(needed)) * 100;
  
  return (
    <div className="border border-[#E5E7EB] rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <div className="bg-[#DBEAFE] p-2.5 rounded-xl h-12 w-12 flex items-center justify-center text-[#155DFC]">
            <Building2 size={24} strokeWidth={2} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#101828] mb-1">{hospital}</h4>
            <p className="text-sm text-[#6A7282]">Submitted {submittedDate}</p>
          </div>
        </div>
        <span className="bg-[#FEF9C2] text-[#A65F00] px-3 py-1.5 rounded-full text-xs font-semibold">
          Pending
        </span>
      </div>

      {/* Department, Shift, Date, Required Info Grid */}
      <div className="grid grid-cols-4 gap-4 mb-5 pb-5 border-b border-gray-100">
        <InfoItem 
          label="Department" 
          value={dept} 
          icon={<Heart size={16} />}
          iconColor="text-red-500" 
          bgColor="bg-red-50" 
        />
        <InfoItem 
          label="Shift" 
          value={shift} 
          icon={<Clock size={16} />}
          iconColor="text-purple-500" 
          bgColor="bg-purple-50" 
        />
        <InfoItem 
          label="Date" 
          value={date} 
          icon={<CalendarDays size={16} />}
          iconColor="text-green-500" 
          bgColor="bg-green-50" 
        />
        <InfoItem 
          label="Required" 
          value={`${current} / ${needed}`} 
          icon={<UserCheck size={16} />}
          iconColor="text-blue-500" 
          bgColor="bg-blue-50" 
        />
      </div>

      {/* Contact Information */}
      <div className="flex items-center gap-6 mb-5 text-sm text-[#6A7282]">
        <div className="flex items-center gap-2">
          <User size={16} className="text-[#6A7282]" />
          <span>{contactName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} className="text-[#6A7282]" />
          <span>{contactPhone}</span>
        </div>
      </div>

      {/* Assignment Progress Bar */}
      <div className="space-y-2 mb-5">
        <div className="flex justify-between text-xs font-semibold text-[#364153]">
          <span>Assignment Progress</span>
          <span>{progress.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-[#E5E7EB] h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#00D5BE] to-[#00B8DB] transition-all duration-300 ease-out"
            style={{ width: `${Math.max(progress, 2)}%` }}
          ></div>
        </div>
      </div>

      {/* Assign Nurses Button */}
      <button className="w-full bg-gradient-to-r from-[#00BBA7] to-[#0092B8] text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
        Assign Nurses ({needed} needed)
      </button>
    </div>
  );
};

// Info Item Component with Icons
const InfoItem = ({ label, value, icon, iconColor, bgColor }) => (
  <div className="flex items-center gap-3">
    <div className={`${bgColor} ${iconColor} p-2 rounded-lg flex items-center justify-center`}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] uppercase text-gray-500 font-medium tracking-wide">{label}</p>
      <p className="font-bold text-sm text-[#101828] mt-0.5">{value}</p>
    </div>
  </div>
);

export default ImprovedAdminDashboard;

