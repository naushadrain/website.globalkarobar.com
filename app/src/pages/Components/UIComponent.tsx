import { Check } from "lucide-react";
import React from "react";
import { Input, Select } from "./Form";


export const StepIndicator = ({ steps, currentStep }: { steps: string[], currentStep: number }) => (
    <div className="flex items-center justify-between mb-8">
        {steps.map((step, idx) => (
            <React.Fragment key={idx}>
                <div className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${idx < currentStep ? 'bg-orange-500 text-white' :
                        idx === currentStep ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                        {idx < currentStep ? <Check size={20} /> : idx + 1}
                    </div>
                    <span className={`text-xs mt-2 font-medium ${idx === currentStep ? 'text-orange-600' : 'text-gray-500'}`}>
                        {step}
                    </span>
                </div>
                {idx < steps.length - 1 && (
                    <div className={`h-1 flex-1 mx-2 rounded transition-all ${idx < currentStep ? 'bg-orange-500' : 'bg-gray-200'}`} />
                )}
            </React.Fragment>
        ))}
    </div>
);

type ButtonVariant = 'primary' | 'secondary';

export const Button = ({
    children,
    variant = 'primary',
    ...props
}: {
    children: React.ReactNode;
    variant?: ButtonVariant;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    className?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) => {
    const variants: Record<ButtonVariant, string> = {
        primary: 'bg-orange-600 text-white hover:bg-orange-700 shadow-sm hover:shadow-md disabled:bg-gray-400',
        secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-100',
    };

    return (
        <button
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:cursor-not-allowed ${variants[variant]}`}
            {...props}
        >
            {children}
        </button>
    );
};

export const PersonalInfo = () => (
    <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Full Name" name="fullName" placeholder="Enter your full name" required />
            <Input label="Email" name="email" type="email" placeholder="your@email.com" required />
            <Input label="Phone" name="phone" type="tel" placeholder="98********" required />
            <Input label="Password" name="password" type="password" placeholder="Create password" required />
        </div>
    </div>
);

export const BusinessInfo = () => {
    const businessTypes = [
        { value: 'WHOLESALER', label: 'WHOLESALER' },
        { value: 'MANUFACTURER', label: 'MANUFACTURER' },
        { value: 'IMPORTER', label: 'IMPORTER' },
        { value: 'RETAILER', label: 'BUYER' },
    ];
    return (
        <div className="grid grid-col-1 md:grid-cols-2 gap-4">
            <Input label="Business Name" name="businessName" placeholder="Enter your business name" required />
            <Select label="Business Type" name="businessType" options={businessTypes} required />
        </div>
    );
};
