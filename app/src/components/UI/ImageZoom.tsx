// import { useRef } from 'react';
// import Image from 'next/image';

// export default function ZoomImage({
//     src,
//     alt,
//     size = 500, // <-- control fixed size here
// }: {
//     src: string;
//     alt: string;
//     size?: number;
// }) {
//     const zoomRef = useRef<HTMLDivElement>(null);

//     const handleMouseMove = (e: React.MouseEvent) => {
//         const container = zoomRef.current;
//         if (!container) return;

//         const rect = container.getBoundingClientRect();
//         const x = ((e.clientX - rect.left) / rect.width) * 100;
//         const y = ((e.clientY - rect.top) / rect.height) * 100;

//         container.style.transformOrigin = `${x}% ${y}%`;
//         container.style.transform = 'scale(2)';
//     };

//     const handleMouseLeave = () => {
//         const container = zoomRef.current;
//         if (!container) return;

//         container.style.transform = 'scale(1)';
//         container.style.transformOrigin = 'center';
//     };

//     return (
//         <div
//             className="border border-gray-200 rounded-lg overflow-hidden relative"
//             style={{ width: size, height: size }}
//         >
//             <div
//                 ref={zoomRef}
//                 onMouseMove={handleMouseMove}
//                 onMouseLeave={handleMouseLeave}
//                 className="transition-transform duration-200 ease-in-out w-full h-full"
//             >
//                 <img
//                     src={src}
//                     alt={alt}
//                     className="object-contain h-full cursor-zoom-in"
//                 />
//             </div>
//         </div>
//     );
// }


import { useRef } from "react";

export default function ZoomImage({
  src,
  alt,
  size = 500,
}: {
  src: string;
  alt: string;
  size?: number;
}) {
  const zoomRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const container = zoomRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    container.style.transformOrigin = `${x}% ${y}%`;
    container.style.transform = "scale(2)";
  };

  const handleMouseLeave = () => {
    const container = zoomRef.current;
    if (!container) return;

    container.style.transform = "scale(1)";
    container.style.transformOrigin = "center";
  };

  return (
    <div
      className="relative border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
      style={{ width: size, height: size }}
    >
      {/* Zoom Layer */}
      <div
        ref={zoomRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full transition-transform duration-300 ease-out"
      >
        {/* Uniform Image */}
        <img
          src={src || "/no-image.png"}
          alt={alt}
        //   fill
          className="object-contain p-4 cursor-zoom-in select-none"
          sizes={`${size}px`}
        //   priority
        />
      </div>
    </div>
  );
}