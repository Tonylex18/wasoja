import { useState, useRef } from "react";
import { Camera } from "lucide-react";
import Logo from "../assets/logo.png";

const Profile = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  const passwordValidation = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password)
  };

  const handleContinue = () => {
    if (name && password === confirmPassword && Object.values(passwordValidation).every(v => v)) {
      onNavigate('success');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-1">
        <div className="flex justify-between items-center mb-16">
          <div className="">
            <img src={Logo} alt="Wasoja logo" className='w-24 h-auto object-cover' />
          </div>
          <div className="text-sm text-gray-600">English (UK)</div>
        </div>

        <div className="max-w-lg mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center">Create your profile</h1>
          <p className="text-gray-600 mb-8 text-center">This is what others will see</p>

          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-3 overflow-hidden">
              {selectedImage ? (
                <img src={selectedImage} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="text-4xl">😊</span>
              )}
            </div>
            <div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
              <span
                className="flex items-center cursor-pointer gap-2 hover:underline text-teal-600"
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
              >
                <Camera className="w-4 h-4" />
                Add a photo
              </span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Set your password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Confirm password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Enter password again"
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 ${passwordValidation.length ? 'bg-teal-600 border-teal-600' : 'border-gray-300'}`} />
              <span className="text-sm text-gray-600">At least 8 characters</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 ${passwordValidation.lowercase ? 'bg-teal-600 border-teal-600' : 'border-gray-300'}`} />
              <span className="text-sm text-gray-600">One lowercase character</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 ${passwordValidation.uppercase ? 'bg-teal-600 border-teal-600' : 'border-gray-300'}`} />
              <span className="text-sm text-gray-600">One uppercase character</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 ${passwordValidation.number ? 'bg-teal-600 border-teal-600' : 'border-gray-300'}`} />
              <span className="text-sm text-gray-600">One number or symbol</span>
            </div>
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-teal-600 text-white py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile