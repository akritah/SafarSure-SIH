import React from 'react';
import { User, Phone, Mail, Droplet, AlertTriangle, Users, Calendar, Languages, Car, Accessibility, Shield } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  profilePhoto: File | null;
  bloodGroup: string;
  allergies: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  languages: string[];
  transportMode: string;
  accessibilityNeeds: string;
}

interface SafetyPassportProps {
  formData: FormData;
}

const SafetyPassport: React.FC<SafetyPassportProps> = ({ formData }) => {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-6 h-fit">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Safety Passport</h3>
        <p className="text-sm text-gray-600">Live Preview</p>
      </div>

      {/* Profile Section */}
      <div className="mb-6 p-4 bg-white/30 rounded-xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center overflow-hidden">
            {formData.profilePhoto ? (
              <img
                src={URL.createObjectURL(formData.profilePhoto)}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-8 h-8 text-gray-500" />
            )}
          </div>
          <div>
            <h4 className="font-bold text-gray-800">
              {formData.name || 'Your Name'}
            </h4>
            <p className="text-sm text-gray-600">
              {formData.age && `Age: ${formData.age}`}
              {formData.age && formData.gender && ' • '}
              {formData.gender && formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1)}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          {formData.email && (
            <div className="flex items-center text-gray-700">
              <Mail className="w-4 h-4 mr-2 text-gray-400" />
              {formData.email}
            </div>
          )}
          {formData.phone && (
            <div className="flex items-center text-gray-700">
              <Phone className="w-4 h-4 mr-2 text-gray-400" />
              {formData.phone}
            </div>
          )}
        </div>
      </div>

      {/* Medical Information */}
      <div className="mb-6 p-4 bg-white/30 rounded-xl">
        <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
          <Droplet className="w-5 h-5 mr-2 text-red-500" />
          Medical Info
        </h5>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Blood Group:</span>
            <span className="font-medium text-gray-800">
              {formData.bloodGroup || 'Not specified'}
            </span>
          </div>
          {formData.allergies && (
            <div>
              <span className="text-gray-600 flex items-center mb-1">
                <AlertTriangle className="w-4 h-4 mr-1 text-yellow-500" />
                Allergies:
              </span>
              <p className="text-gray-800 bg-yellow-50 p-2 rounded-lg text-xs">
                {formData.allergies}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mb-6 p-4 bg-white/30 rounded-xl">
        <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
          <Users className="w-5 h-5 mr-2 text-blue-500" />
          Emergency Contact
        </h5>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Name:</span>
            <span className="font-medium text-gray-800">
              {formData.emergencyContactName || 'Not specified'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Phone:</span>
            <span className="font-medium text-gray-800">
              {formData.emergencyContactPhone || 'Not specified'}
            </span>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="p-4 bg-white/30 rounded-xl">
        <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
          <Languages className="w-5 h-5 mr-2 text-purple-500" />
          Preferences
        </h5>
        <div className="space-y-2 text-sm">
          {formData.languages.length > 0 && (
            <div>
              <span className="text-gray-600 block mb-1">Languages:</span>
              <div className="flex flex-wrap gap-1">
                {formData.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}
          {formData.transportMode && (
            <div className="flex justify-between">
              <span className="text-gray-600 flex items-center">
                <Car className="w-4 h-4 mr-1" />
                Transport:
              </span>
              <span className="font-medium text-gray-800 capitalize">
                {formData.transportMode.replace('-', ' ')}
              </span>
            </div>
          )}
          {formData.accessibilityNeeds && (
            <div>
              <span className="text-gray-600 flex items-center mb-1">
                <Accessibility className="w-4 h-4 mr-1 text-green-500" />
                Accessibility:
              </span>
              <p className="text-gray-800 bg-green-50 p-2 rounded-lg text-xs">
                {formData.accessibilityNeeds}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafetyPassport;