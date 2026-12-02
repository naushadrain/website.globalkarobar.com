import { Mail, MessageCircle, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ShareButton() {
    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success("Link copied to clipboard!");
        } catch (err) {
            console.error("Failed to copy link", err);
        }
    };

    const url =
        typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
    const text = encodeURIComponent("Check out this product!");

    return (
        <div className="space-y-3">
            <div className="text-sm text-gray-600">Share:</div>
            <div className="flex gap-2">
                <Link
                    href={`mailto:?subject=Product&body=${text}%0A${url}`}
                    className="w-10 h-10 bg-gray-400 hover:bg-gray-500 text-white rounded flex items-center justify-center transition">
                    <Mail size={18} />
                </Link>

                <Link
                    href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`}
                    className="w-10 h-10 bg-blue-400 hover:bg-blue-500 text-white rounded flex items-center justify-center transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                    </svg>
                </Link>

                <Link
                    href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
                    className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded flex items-center justify-center transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                </Link>

                <Link
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
                    className="w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded flex items-center justify-center transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
                    </svg>
                </Link>

                <Link
                    href={`https://wa.me/?text=${text}%20${url}`}
                    className="w-10 h-10 bg-green-500 hover:bg-green-600 text-white rounded flex items-center justify-center transition">
                    <MessageCircle size={18} />
                </Link>

                {/* Copy Link */}
                <button
                    onClick={handleCopyLink}
                    title="Copy link"
                    className="w-10 h-10 bg-gray-700 hover:bg-gray-800 text-white rounded flex items-center justify-center transition"
                >
                    <LinkIcon size={18} />
                </button>
            </div>
        </div>
    );
}
