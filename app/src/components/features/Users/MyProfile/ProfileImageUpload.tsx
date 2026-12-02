import { compressImageToBase64 } from "@/app/src/utils/compressImage.utils";
import { useFormikContext } from "formik";
import { useRef } from "react";
import { toast } from "react-hot-toast";

interface FormValues {
    profileImage: string;
}

export function ProfileImageUpload() {
    const { values, setFieldValue } = useFormikContext<FormValues>();
    const fileRef = useRef<HTMLInputElement>(null);

    const MAX_SIZE = 700 * 1024; // 700KB

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // ❌ Not an image
        if (!file.type.startsWith("image/")) {
            toast.error("Please upload a valid image file");
            return;
        }

        // ❌ File too large
        if (file.size > MAX_SIZE) {
            toast.error("Image must be smaller than 700KB");
            return;
        }

        try {
            const compressedBase64 = await compressImageToBase64(file, 900);
            setFieldValue("profileImage", compressedBase64);
        } catch (err) {
            toast.error("Image too large or cannot be compressed");
        }
    };

    return (
        <div className="flex items-center space-x-6">
            {/* Preview */}
            <div className="w-24 h-24 rounded-full border overflow-hidden bg-gray-100">
                {values.profileImage ? (
                    <img
                        src={values.profileImage}
                        className="w-full h-full object-cover"
                        alt="profile"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                    </div>
                )}
            </div>

            {/* Upload */}
            <div>
                <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-900 font-medium rounded-md hover:bg-gray-300"
                >
                    Upload Photo
                </button>

                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                />
            </div>
        </div>
    );
}