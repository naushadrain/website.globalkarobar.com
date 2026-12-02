import { Star, BadgeCheck } from "lucide-react";

interface IProps {
    reviewerRating: number;
    comment: string;
    fullName: string;
}

export const ProductReview = ({ reviewerRating, comment, fullName }: IProps) => {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 hover:shadow-md transition">

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={18}
                        className={
                            i < reviewerRating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                        }
                    />
                ))}
            </div>

            {/* Comment */}
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                {comment}
            </p>

            {/* Reviewer */}
            <div className="flex items-center mt-3">

                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
                        {fullName.charAt(0)}
                    </div>

                    <span className="text-sm font-medium text-gray-800">
                        {fullName}
                    </span>
                </div>

                {/* Verified Purchase */}
                <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                    <BadgeCheck size={14} className="fill-green-600 text-white" />
                    Verified Purchase
                </div>

            </div>
        </div>
    );
};