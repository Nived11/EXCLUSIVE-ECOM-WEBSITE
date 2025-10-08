import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import SidebarLayout from '../../layouts/SidebarLayout';

const MyAccount = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [formData, setFormData] = useState({
    firstName: 'Md',
    lastName: 'Rimel',
    email: 'rimel1111@gmail.com',
    address: 'Kingston, 5236, United State',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [originalData, setOriginalData] = useState({ ...formData });

  const handleInputChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveChanges = () => {
    console.log('Saving changes:', formData);
    setOriginalData({ ...formData });
    setIsEditing(false);
    setFormData({
      ...formData,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleCancel = () => {
    setFormData({ ...originalData });
    setIsEditing(false);
  };

  const toggleShowPassword = (field: 'current' | 'new' | 'confirm') => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <SidebarLayout activeItem="profile">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-xl text-red-500 font-medium mb-6">Edit Your Profile</h2>

        <div className="space-y-6">
          {/* First Name and Last Name */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded ${
                  isEditing
                    ? 'bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500'
                    : 'bg-gray-50 text-gray-600 cursor-not-allowed'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded ${
                  isEditing
                    ? 'bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500'
                    : 'bg-gray-50 text-gray-600 cursor-not-allowed'
                }`}
              />
            </div>
          </div>

          {/* Email and Address */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded ${
                  isEditing
                    ? 'bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500'
                    : 'bg-gray-50 text-gray-600 cursor-not-allowed'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded ${
                  isEditing
                    ? 'bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500'
                    : 'bg-gray-50 text-gray-600 cursor-not-allowed'
                }`}
              />
            </div>
          </div>

          {/* Password Changes */}
          {isEditing && (
            <div className="space-y-4 mt-8">
              <h3 className="text-sm font-medium">Password Changes</h3>

              {/* Current Password */}
              <div className="relative">
                <input
                  type={showPassword.current ? 'text' : 'password'}
                  name="currentPassword"
                  placeholder="Current Password"
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => toggleShowPassword('current')}
                  className="absolute right-4 top-3 text-gray-600"
                >
                  {showPassword.current ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* New Password */}
              <div className="relative">
                <input
                  type={showPassword.new ? 'text' : 'password'}
                  name="newPassword"
                  placeholder="New Password"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => toggleShowPassword('new')}
                  className="absolute right-4 top-3 text-gray-600"
                >
                  {showPassword.new ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showPassword.confirm ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => toggleShowPassword('confirm')}
                  className="absolute right-4 top-3 text-gray-600"
                >
                  {showPassword.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Edit
              </button>
            ) : (
              <>
                <button
                  onClick={handleCancel}
                  className="px-8 py-3 text-gray-700 hover:bg-gray-100 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Save Changes
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
};

export default MyAccount;
