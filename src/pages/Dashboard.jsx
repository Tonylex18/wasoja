import { Bell, CreditCard, HelpCircle, Home, MessageSquare, Settings, ShoppingBag, ShoppingCart, X } from "lucide-react";
import Logo from "../assets/logo.png";
import { useState } from "react";
import NinVerificationModal from "../components/Nin.verification.modal";
import Bvnverification from "../components/BVN.verification";
import Bankverification from "../components/Bank.details";

const Dashboard = ({ onNavigate }) => {
    const [showKYC, setShowKYC] = useState(false);
    const [showNINModal, setShowNINModal] = useState(false);
    const [ninNumber, setNinNumber] = useState('');
    const [showBVNModal, setShowBVNModal] = useState(false);
    const [bvnNumber, setBVNNumber] = useState();
    const [bankName, setBankName] = useState();
    const [bankAccountNumber, setBanAccountkNumber] = useState();
    const [showBankModal, setShowBankModal] = useState(false);
    const [ninFile, setNinFile] = useState(null);

    const [ninSuccess, setNinSuccess] = useState(false);
    const [ninError, setNinError] = useState(false);
    const [bvnSuccess, setBvnSuccess] = useState(false);
    const [bvnError, setBvnError] = useState(false);
    const [bankSuccess, setBankSuccess] = useState(false);
    const [bankError, setBankError] = useState(false);

    const [ninCompleted, setNinCompleted] = useState(false);
    const [bvnCompleted, setBvnCompleted] = useState(false);
    const [bankCompleted, setBankCompleted] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 5 * 1024 * 1024) {
            setNinFile(file);
        } else {
            alert('File size must be less than 5MB');
        }
    };

    const handleNINSubmit = () => {
        if (ninNumber.length === 11 && ninFile) {
            setNinSuccess(true);
        } else {
            setNinError(true);
        }
    };

    const handleBVNSubmit = () => {
        if (bvnNumber.length === 11) {
            // alert('BVN verification submitted succesfully');
            setBvnSuccess(true);
            // setShowBVNModal(false);
            // setBVNNumber('');
            // setBvnCompleted(true);
        } else {
            setBvnError(true);
        }
    }

    const handleBankDetailsSubmit = () => {
        if (bankName && bankAccountNumber === 10) {
            setBankSuccess(true);
            // alert('Bank details verification submitted successfully')
            // setShowBankModal(false);
            // setBankName('')
            // bankAccountNumber('')
        } else {
            setBankError(true);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="fixed top-0 left-0 w-30 bg-white border-r flex flex-col items-center h-screen z-10">
                <div className="mb-12 mt-3 flex flex-col items-center">
                    <img src={Logo} alt="wasoja" className="w-16 h-auto mb-2 object-cover" />
                </div>
                <nav className="flex flex-col w-full items-center">
                    <div className="bg-teal-900 rounded-xl py-4 px-4 flex flex-col items-center justify-center cursor-pointer">
                        <Home className="w-6 h-auto text-white mb-1" />
                        <span className="text-[10px] text-white font-medium">DASHBOARD</span>
                    </div>
                    <div className=" rounded-xl py-4 px-4 flex flex-col items-center cursor-pointer">
                        <ShoppingBag className="w-6 h-6 text-gray-700 mb-1" />
                        <span className="text-xs text-gray-700 font-medium">STORE</span>
                    </div>
                    <div className=" rounded-xl py-4 px-4 flex flex-col items-center cursor-pointer">
                        <MessageSquare className="w-6 h-6 text-gray-700 mb-1" />
                        <span className="text-xs text-gray-700 font-medium">CHATS</span>
                    </div>
                    <div className=" rounded-xl py-4 px-4 flex flex-col items-center cursor-pointer">
                        <ShoppingCart className="w-6 h-6 text-gray-700 mb-1" />
                        <span className="text-xs text-gray-700 font-medium">ORDERS</span>
                    </div>
                    <div className=" rounded-xl py-4 px-4 flex flex-col items-center cursor-pointer">
                        <CreditCard className="w-6 h-6 text-gray-700 mb-1" />
                        <span className="text-xs text-gray-700 font-medium">PAYMENTS</span>
                    </div>
                    <div className=" rounded-xl py-4 px-4 flex flex-col items-center cursor-pointer">
                        <Settings className="w-6 h-6 text-gray-700 mb-1" />
                        <span className="text-xs text-gray-700 font-medium">SETTINGS</span>
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="ml-[120px] flex-1 h-screen overflow-y-auto">
                <div className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
                    <h2 className="text-xl">Welcome back, Alex Sola</h2>
                    <div className="flex gap-4">
                        <button className="p-2 hover:bg-gray-100 rounded-full">
                            <Bell className="w-6 h-6 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full">
                            <HelpCircle className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>

                <div className="p-8">
                    <div className="bg-white rounded-lg shadow p-6 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
                                <img src="/api/placeholder/64/64" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold">Alex Sola</h3>
                                <button className="text-teal-600 text-sm hover:underline">View profile</button>
                            </div>
                        </div>
                    </div>

                    {/* KYC Alert */}
                    {!showKYC && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 flex justify-between items-center">
                            <div>
                                <h4 className="font-semibold mb-1">Complete your KYC</h4>
                                <p className="text-sm text-gray-600">You are required to complete your KYC in order to start selling</p>
                            </div>
                            <button
                                onClick={() => setShowKYC(true)}
                                className="bg-red-100 text-red-600 px-6 py-2 rounded-lg hover:bg-red-200 transition-colors"
                            >
                                Start now
                            </button>
                        </div>
                    )}

                    {showKYC ? (
                        <div className="">
                            <div className="bg-[#EFF5F5] rounded-lg p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-2xl font-bold">Complete your profile</h2>
                                    <div className="text-gray-600">
                                        <span className="font-semibold">3 / 5</span>
                                        <span className="text-sm ml-2">steps remaining</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-8">You are required to complete your profile in order to start selling</p>

                                {/* Verification Steps */}
                                <div className="space-y-4">
                                    <div className="bg-white border-l-4 border-green-500 rounded-lg p-6 flex justify-between items-center">
                                        <div>
                                            <h3 className="text-lg font-semibold mb-1">Basic information</h3>
                                            <p className="text-sm text-gray-600">You are required to complete your profile in order to start selling</p>
                                        </div>
                                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                            Completed
                                        </span>
                                    </div>

                                    {/* NIN Verification */}
                                    <div className={`bg-white rounded-lg p-6 flex justify-between items-center border-l-4 ${ninCompleted ? 'border-green-500' : 'border-red-500'}`}>
                                        <div>
                                            <h3 className="text-lg font-semibold mb-1">NIN Verification</h3>
                                            <p className="text-sm text-gray-600">Required to verify identity</p>
                                        </div>
                                        {ninCompleted ? (
                                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                                Completed
                                            </span>
                                        ) : (
                                            <button
                                                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                                                onClick={() => setShowNINModal(true)}
                                            >
                                                Get Started
                                            </button>
                                        )}
                                    </div>

                                    {/* BVN Verification */}
                                    <div className={`bg-white rounded-lg p-6 flex justify-between items-center border-l-4 ${bvnCompleted ? 'border-green-500' : 'border-red-500'}`}>
                                        <div>
                                            <h3 className="text-lg font-semibold mb-1">BVN Verification</h3>
                                            <p className="text-sm text-gray-600">Required to recieve payments</p>
                                        </div>
                                        {bvnCompleted ? (
                                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                                Completed
                                            </span>
                                        ) : (
                                            <button
                                                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                                                onClick={() => ninCompleted && setShowBVNModal(true)}
                                                disabled={!ninCompleted}
                                                style={{ opacity: ninCompleted ? 1 : 0.5, cursor: ninCompleted ? 'pointer' : 'not-allowed' }}
                                            >
                                                Get Started
                                            </button>
                                        )}
                                    </div>

                                    {/* Bank Account Details */}
                                    <div className={`bg-white rounded-lg p-6 flex justify-between items-center border-l-4 ${bankCompleted ? 'border-green-500' : 'border-red-500'}`}>
                                        <div>
                                            <h3 className="text-lg font-semibold mb-1">Bank Account Details</h3>
                                            <p className="text-sm text-gray-600">Account information for recieving payments</p>
                                        </div>
                                        {bankCompleted ? (
                                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                                Completed
                                            </span>
                                        ) : (
                                            <button
                                                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                                                onClick={() => bvnCompleted && setShowBankModal(true)}
                                                disabled={!bvnCompleted}
                                                style={{ opacity: bvnCompleted ? 1 : 0.5, cursor: bvnCompleted ? 'pointer' : 'not-allowed' }}
                                            >
                                                Get Started
                                            </button>
                                        )}
                                    </div>

                                    {/* Business Documents - Optional */}
                                    <div className="bg-white border-l-4 border-yellow-500 rounded-lg p-6 flex justify-between items-center">
                                        <div>
                                            <h3 className="text-lg font-semibold mb-1">Business Documents</h3>
                                            <p className="text-sm text-gray-600">
                                                CAC registration and business verification <span className="text-yellow-600 font-medium">(Optional)</span>
                                            </p>
                                        </div>
                                        <button className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors">
                                            Get Started
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Performance Overview */}
                            <h3 className="text-2xl font-bold mb-6">Performance Overview</h3>
                            <div className="grid md:grid-cols-4 gap-6 mb-8">
                                <div className="bg-cyan-50 p-6 rounded-lg text-center">
                                    <div className="text-4xl font-bold mb-2">0</div>
                                    <div className="text-gray-600">Products Listed</div>
                                </div>
                                <div className="bg-cyan-50 p-6 rounded-lg text-center">
                                    <div className="text-4xl font-bold mb-2">0</div>
                                    <div className="text-gray-600">Orders Recieved</div>
                                </div>
                                <div className="bg-cyan-50 p-6 rounded-lg text-center">
                                    <div className="text-4xl font-bold mb-2">0</div>
                                    <div className="text-gray-600">Total Earnings</div>
                                </div>
                                <div className="bg-cyan-50 p-6 rounded-lg text-center">
                                    <div className="text-4xl font-bold mb-2">0</div>
                                    <div className="text-gray-600">Customer Reviews</div>
                                </div>
                            </div>

                            {/* Recent Orders & Quick Insights */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <h4 className="font-semibold mb-4">Recent Orders</h4>
                                    <div className="text-center py-12">
                                        <div className="flex justify-center mb-4">
                                            <div className="relative">
                                                <div className="w-24 h-24 bg-orange-200 rounded-lg flex items-center justify-center">
                                                    <div className="text-4xl">📁</div>
                                                </div>
                                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                                    <X className="w-5 h-5 text-red-500" />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 text-sm">No order yet. Add products to your store to start getting orders.</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <h4 className="font-semibold mb-4">Quick Insights</h4>
                                    <div className="text-center py-12">
                                        <div className="flex justify-center mb-4">
                                            <div className="relative">
                                                <div className="w-24 h-24 bg-orange-200 rounded-lg flex items-center justify-center">
                                                    <div className="text-4xl">📁</div>
                                                </div>
                                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                                    <X className="w-5 h-5 text-red-500" />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 text-sm">No insights yet. Recieve orders to start getting insights</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
            {showNINModal && (
                <NinVerificationModal
                    open={showNINModal}
                    onClose={() => {
                        setShowNINModal(false);
                        setNinNumber('');
                        setNinFile(null);
                    }}
                    ninNumber={ninNumber}
                    setNinNumber={setNinNumber}
                    ninFile={ninFile}
                    setNinFile={setNinFile}
                    onSubmit={handleNINSubmit}
                    showSuccess={ninSuccess}
                    showError={ninError}
                    onSuccessClose={() => {
                        setNinSuccess(false);
                        setShowNINModal(false);
                        setNinNumber('');
                        setNinFile(null);
                        setNinCompleted(true);
                    }}
                    onErrorClose={() => {
                        setNinError(false);
                    }}
                />
            )}

            {/* BVN modal */}
            {showBVNModal && (
                <Bvnverification
                    open={showBVNModal}
                    onClose={() => {
                        setShowBVNModal(false);
                        setBVNNumber('')
                    }}
                    bvnNumber={bvnNumber}
                    setBVNNumber={setBVNNumber}
                    onSubmit={handleBVNSubmit}
                    showSuccess={bvnSuccess}
                    showError={bvnError}
                    onSuccessClose={() => {
                        setBvnSuccess(false);
                        setShowBVNModal(false);
                        setBVNNumber('');
                        setBvnCompleted(true);
                    }}
                    onErrorClose={() => {
                        setBvnError(false);
                    }}
                />
            )}

            {/* Bank details modal */}
            {showBankModal && (
                <Bankverification
                    open={showBankModal}
                    onClose={() => {
                        setShowBankModal(false);
                        setBankName('')
                        setBanAccountkNumber('')
                    }}
                    bankName={bankName}
                    bankAccountNumber={bankAccountNumber}
                    onSubmit={handleBankDetailsSubmit}
                    showSuccess={bankSuccess}
                    showError={bankError}
                    onSuccessClose={() => {
                        setBankSuccess(false);
                        setShowBankModal(false);
                        setBankName('');
                        setBanAccountkNumber('');
                        setBankCompleted(true);
                    }}
                    onErrorClose={() => {
                        setBankError(false);
                    }}
                />
            )}
        </div>
    );
};

export default Dashboard