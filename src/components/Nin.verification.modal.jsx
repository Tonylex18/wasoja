import { X } from "lucide-react";
import Logo from "../assets/logo.png";
import React, { useState } from "react";

// Success Modal
const NinSuccessModal = ({ open, onClose }) => {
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
                        <div className="font-semibold text-lg mb-2">Welldone ! You have successfully verify your NIN.</div>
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
const NinErrorModal = ({ open, onClose }) => {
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

const NinVerificationModal = ({
    open,
    onClose,
    ninNumber,
    setNinNumber,
    ninFile,
    setNinFile,
    onSubmit,
    showSuccess,
    showError,
    onSuccessClose,
    onErrorClose,
}) => {
    if (!open) return null;

    // For image preview
    const isImage = ninFile && ninFile.type && ninFile.type.startsWith('image/');
    const [imgPreview, setImgPreview] = useState(null);

    // Update preview when file changes
    React.useEffect(() => {
        if (isImage) {
            const reader = new FileReader();
            reader.onload = e => setImgPreview(e.target.result);
            reader.readAsDataURL(ninFile);
        } else {
            setImgPreview(null);
        }
    }, [ninFile]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 5 * 1024 * 1024) {
            setNinFile(file);
        } else {
            alert('File size must be less than 5MB');
        }
    };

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
                        <h2 className="text-2xl font-bold mb-2">NIN Verification</h2>
                        <p className="text-gray-600 text-center mb-4">
                            Verify your National Identification Number to confirm identity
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
                        <label className="block mb-2 font-medium">National Identification Number (NIN)*</label>
                        <input
                            type="text"
                            maxLength={11}
                            value={ninNumber}
                            onChange={e => setNinNumber(e.target.value.replace(/\D/g, ''))}
                            placeholder="Enter your 11-digit NIN"
                            className="w-full border rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                        <div className="mb-6">
                            <label className="block mb-2 font-medium">Upload NIN Document</label>
                            <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer bg-gray-50">
                                <input
                                    type="file"
                                    accept=".jpg,.png,.pdf"
                                    className="hidden"
                                    id="nin-upload"
                                    onChange={handleFileChange}
                                />
                                <label htmlFor="nin-upload" className="flex flex-col items-center cursor-pointer">
                                    <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
                                        <path d="M12 16v-8m0 8l-4-4m4 4l4-4" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    {/* Only show instructions and file name if not image or no preview */}
                                    {!(isImage && imgPreview) && (
                                        <>
                                            <span className="mt-2 text-gray-600 text-sm">Click to upload or drag file here</span>
                                            <span className="text-xs text-gray-400 mt-1">JPG, PNG, PDF up to 5MB</span>
                                            {ninFile && (
                                                <span className="mt-2 text-teal-700 text-xs">{ninFile.name}</span>
                                            )}
                                        </>
                                    )}
                                    {/* Image preview */}
                                    {isImage && imgPreview && (
                                        <img
                                            src={imgPreview}
                                            alt="Preview"
                                            className="mt-2 rounded max-h-32 border"
                                            style={{ objectFit: 'contain' }}
                                        />
                                    )}
                                </label>
                            </div>
                        </div>
                        <button
                            className="w-full bg-teal-700 text-white py-3 rounded-lg font-semibold text-lg hover:bg-teal-800 transition"
                            onClick={onSubmit}
                            disabled={false}
                        >
                            Verify
                        </button>
                    </div>
                </div>
            </div>
            <NinSuccessModal open={showSuccess} onClose={onSuccessClose} />
            <NinErrorModal open={showError} onClose={onErrorClose} />
        </>
    );
};

export default NinVerificationModal;