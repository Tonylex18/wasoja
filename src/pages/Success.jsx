import { Check } from "lucide-react";
import Logo from "../assets/logo.png";

const Success = ({ onNavigate }) => {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-1">
                <div className="flex justify-between items-center mb-10">
                    <div className="">
                        <img src={Logo} alt="Wasoja logo" className='w-24 h-auto object-cover' />
                    </div>
                    <div className="text-sm text-gray-600">English (UK)</div>
                </div>

                <div className="max-w-2xl mx-auto text-center">
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 bg-[#008000] rounded-full flex items-center justify-center">
                            <Check className="w-12 h-12 text-white" />
                        </div>
                    </div>

                    <h1 className="text-4xl font-medium mb-4">Congratulations. You're in!</h1>
                    <p className="text-gray-600 mb-12">Your vendor account has been created successfully. <br /> You can now start setting up your stall.</p>

                    <div className="space-y-6 mb-12">
                        <div className="flex items-start gap-4 text-left pb-4 border-b">
                            <div className="w-12 h-12 bg-[#008000] rounded-full flex items-center justify-center shrink-0">
                                <span className="text-white font-medium">1</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-medium mb-1">Complete Your Profile</h3>
                                <p className="text-gray-600">Finish setting up important aspects of your profile</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 border-b pb-4 text-left">
                            <div className="w-12 h-12 bg-[#008000] rounded-full flex items-center justify-center shrink-0">
                                <span className="text-white font-medium">2</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-medium mb-1">Create Your Stall</h3>
                                <p className="text-gray-600">Set up your virtual marketplace</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 text-left">
                            <div className="w-12 h-12 bg-[#008000] rounded-full flex items-center justify-center shrink-0">
                                <span className="text-white font-medium">3</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-medium mb-1">Start Selling</h3>
                                <p className="text-gray-600">Connect with buyers worldwide</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => onNavigate('dashboard')}
                        className="w-full max-w-md bg-[#008000] text-white py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors"
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Success