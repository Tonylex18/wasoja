import { CircleAlert, X } from "lucide-react";
import Logo from "../assets/logo.png"

// Success Modal
const BankSuccessModal = ({ open, onClose }) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 flex flex-col items-center relative">
                <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" onClick={onClose}>
                    <X className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="12" fill="#059669" />
                            <path d="M8 12.5l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <div className="font-semibold text-lg mb-2">Welldone ! You have successfully added your bank details.</div>
                        <button className="w-full bg-teal-900 text-white py-2 rounded-lg mt-4 font-semibold" onClick={onClose}>
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Error Modal
const BankErrorModal = ({ open, onClose }) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 flex flex-col items-center relative">
                <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" onClick={onClose}>
                    <X className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="12" fill="#DC2626" />
                            <path d="M12 8v4m0 4h.01" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <div className="font-bold text-lg mb-2 text-red-700">Incorrect entry</div>
                        <div className="text-gray-700 mb-4 text-sm">
                            The information you entered is incomplete or incorrect and couldn’t be verified. Please check again
                        </div>
                        <button className="w-full bg-teal-900 text-white py-2 rounded-lg font-semibold" onClick={onClose}>
                            Try again
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Bankverification = ({
    open,
    onClose,
    bvnNumber,
    setBVNNumber,
    onSubmit,
    showSuccess,
    showError,
    onSuccessClose,
    onErrorClose,
}) => {
    if (!open) return null;

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
                <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-8 relative">
                    <button
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        onClick={onClose}
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div className="flex flex-col items-center mb-6">
                        <img src={Logo} alt="wasoja" className="w-14 h-auto mb-2 object-cover" />
                        <h2 className="text-2xl font-bold mb-2">Bank Details</h2>
                        <p className="text-gray-600 text-center mb-4">
                            Set up your bank information that you'll use to receive payments.
                        </p>
                        <div className="flex items-start justify-center mb-6">
                            <div className="flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold">1</div>
                                <span className="text-xs mt-1">NIN Verification</span>
                            </div>
                            <div className="h-px w-16 bg-gray-300 mt-4"></div>
                            <div className="flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold">2</div>
                                <span className="text-xs mt-1">BVN Verification</span>
                            </div>
                            <div className="h-px w-16 bg-gray-300 mt-4"></div>
                            <div className="flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold">3</div>
                                <span className="text-xs mt-1">Bank Details</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="mb-6 border rounded-xl p-4">
                            <p className="mb-2 font-medium capitalize flex items-center gap-2">
                                <CircleAlert className="text-amber-200" />
                                <span>Important: Account name must match BVN</span>
                            </p>
                            <p className="text-sm">
                                Your bank account name must exactly match as verified in your BVN records.
                            </p>
                        </div>
                        <label className="block mb-2 font-medium">Bank Name*</label>
                        <input
                            type="text"
                            maxLength={11}
                            value={bvnNumber}
                            onChange={e => setBVNNumber(e.target.value.replace(/\D/g, ''))}
                            placeholder="Select your bank"
                            className="w-full border rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />

                        <label className="block mb-2 font-medium">Account Number*</label>
                        <input
                            type="text"
                            maxLength={11}
                            value={bvnNumber}
                            onChange={e => setBVNNumber(e.target.value.replace(/\D/g, ''))}
                            placeholder="Enter your 10-digit account number"
                            className="w-full border rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />

                        <button
                            className="w-full bg-teal-700 text-white py-3 rounded-lg font-semibold text-lg hover:bg-teal-800 transition"
                            onClick={onSubmit}
                            disabled={!bvnNumber}
                        >
                            Verify
                        </button>
                    </div>
                </div>
            </div>
            <BankSuccessModal open={showSuccess} onClose={onSuccessClose} />
            <BankErrorModal open={showError} onClose={onErrorClose} />
        </>
    );
};

export default Bankverification;