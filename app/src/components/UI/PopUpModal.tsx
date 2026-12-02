

'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export const PopupBanner = ({ image }: { image: string }) => {
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        const hasShownPopup = sessionStorage.getItem('hasShownPopup');
        if (!hasShownPopup) {
            const timeout = setTimeout(() => {
                setIsOpen(true);
                sessionStorage.setItem('hasShownPopup', 'true');
            }, 500);

            return () => clearTimeout(timeout);
        }
    }, []);

    const closeModal = () => {
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg max-w-md w-full">
                <button
                    onClick={closeModal}
                    className="absolute top-2 right-2 text-black text-2xl font-bold hover:text-red-500"
                >
                    &times;
                </button>
                <div>
                    <Image
                        src={`${image}`}
                        width={500}
                        height={500}
                        alt="Popup Banner"
                        className="w-full h-auto"
                    />
                </div>
            </div>
        </div>
    );
};
