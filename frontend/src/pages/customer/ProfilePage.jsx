import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, MapPin, Shield, Camera, Edit2, Plus, Trash2 } from 'lucide-react';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const { register: registerPersonal, handleSubmit: handleSubmitPersonal } = useForm({
    defaultValues: { name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 8900' }
  });
  const { register: registerPassword, handleSubmit: handleSubmitPassword } = useForm();

  const onUpdatePersonal = (data) => console.log('Update personal:', data);
  const onUpdatePassword = (data) => console.log('Update password:', data);

  const TABS = [
    { id: 'personal', name: 'Personal Info', icon: User },
    { id: 'addresses', name: 'Addresses', icon: MapPin },
    { id: 'security', name: 'Security', icon: Shield },
  ];

  const MOCK_ADDRESSES = [
    { id: 1, type: 'Home', name: 'John Doe', line1: '123 Main St, Apt 4B', city: 'New York', state: 'NY', zip: '10001', isDefault: true },
    { id: 2, type: 'Office', name: 'John Doe', line1: '456 Tech Park', city: 'San Francisco', state: 'CA', zip: '94105', isDefault: false }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Profile</h1>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-24">
              
              {/* Avatar */}
              <div className="flex flex-col items-center mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
                <div className="relative group">
                  <img src="https://ui-avatars.com/api/?name=John+Doe&background=4f46e5&color=fff&size=128" alt="Profile" className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-md" />
                  <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">John Doe</h3>
                <p className="text-sm text-gray-500">Customer</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <tab.icon className={`w-5 h-5 mr-3 ${activeTab === tab.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`} />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="md:w-3/4">
            
            {/* Personal Info Tab */}
            {activeTab === 'personal' && (
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Personal Information</h2>
                <form onSubmit={handleSubmitPersonal(onUpdatePersonal)} className="space-y-6 max-w-xl">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                    <input type="text" {...registerPersonal('name')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                    <input type="email" {...registerPersonal('email')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                    <input type="tel" {...registerPersonal('phone')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="pt-4">
                    <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Addresses</h2>
                  <button className="flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
                    <Plus className="w-4 h-4 mr-1" /> Add New
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MOCK_ADDRESSES.map(addr => (
                    <div key={addr.id} className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 relative group hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors">
                      {addr.isDefault && (
                        <span className="absolute top-4 right-4 bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">Default</span>
                      )}
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 mr-3">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{addr.type}</h3>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                        <p className="font-medium text-gray-900 dark:text-white">{addr.name}</p>
                        <p>{addr.line1}</p>
                        <p>{addr.city}, {addr.state} {addr.zip}</p>
                      </div>
                      <div className="flex items-center gap-3 border-t border-gray-100 dark:border-gray-700 pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"><Edit2 className="w-4 h-4 mr-1" /> Edit</button>
                        <span className="text-gray-300">|</span>
                        <button className="flex items-center text-sm font-medium text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4 mr-1" /> Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Change Password</h2>
                <form onSubmit={handleSubmitPassword(onUpdatePassword)} className="space-y-6 max-w-xl">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                    <input type="password" {...registerPassword('current')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                    <input type="password" {...registerPassword('new')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                    <input type="password" {...registerPassword('confirm')} className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div className="pt-4">
                    <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
