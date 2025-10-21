import { useState } from "react";
import Logo from "../assets/logo.png";

const Verification = ({ onNavigate }) => {
  const [code, setCode] = useState('');

  const handleContinue = () => {
    if (code) {
      onNavigate('profile');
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

        <div className="max-w-lg mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Start Selling to the World</h1>
          <p className="text-gray-600 mb-12">Join thousands of vendors connecting African diaspora with authentic products from Nigeria</p>

          <div className="text-left mb-2">
            <label className="block text-gray-700 mb-2">Verification code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter code"
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="flex justify-between text-sm mb-6">
            <p className="">
              We sent code to your email. {" "}
              <span className="text-teal-600"><a href="" className="underline">Change email</a></span>
            </p>
            <button className="text-teal-600 hover:underline">Resend code</button>
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-teal-600 text-white py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors mb-8"
          >
            Continue
          </button>

          <div className="text-center">
            <span className="text-gray-600">Already have an account? </span>
            <button onClick={() => onNavigate('login')} className="text-teal-600 font-semibold hover:underline">
              Log In.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verification