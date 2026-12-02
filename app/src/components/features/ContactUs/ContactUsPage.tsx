"use client";

import toast from "react-hot-toast";
import { z } from "zod";
import { BACKEND_URL } from "../../../constant/constant";
import { useState } from "react";

const contactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Full name is required")
        .min(2, "Full name must be at least 2 characters")
        .max(100, "Full name must be at most 100 characters")
        .regex(/^[a-zA-Z\s.'-]+$/, "Full name can only contain letters"),
    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Enter a valid email address"),
    contact: z
        .string()
        .trim()
        .min(1, "Contact number is required")
        .regex(/^(?:\+977[-\s]?)?9\d{9}$/, "Enter a valid phone number (e.g. 98XXXXXXXX)"),
    address: z
        .string()
        .trim()
        .min(1, "Company address is required")
        .min(3, "Company address must be at least 3 characters")
        .max(200, "Company address must be at most 200 characters"),
    subject: z
        .string()
        .trim()
        .min(1, "Subject is required")
        .min(3, "Subject must be at least 3 characters")
        .max(150, "Subject must be at most 150 characters"),
    message: z
        .string()
        .trim()
        .min(1, "Message is required")
        .min(10, "Message must be at least 10 characters")
        .max(2000, "Message must be at most 2000 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;
type ContactErrors = Partial<Record<keyof ContactForm, string>>;

const initialForm: ContactForm = {
    name: "",
    email: "",
    address: "",
    contact: "",
    subject: "",
    message: "",
};

const getErrors = (data: ContactForm): ContactErrors => {
    const result = contactSchema.safeParse(data);
    if (result.success) return {};
    const errors: ContactErrors = {};
    for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactForm;
        if (!errors[field]) errors[field] = issue.message;
    }
    return errors;
};

const inputClass = (hasError: boolean) =>
    `w-full border rounded-md p-3 focus:outline-none focus:ring-2 ${
        hasError ? "border-red-500 focus:ring-red-400" : "focus:ring-[#f85606]"
    }`;

export default function ContactUsPage() {
    const [formData, setFormData] = useState<ContactForm>(initialForm);
    const [errors, setErrors] = useState<ContactErrors>({});
    const [touched, setTouched] = useState<Partial<Record<keyof ContactForm, boolean>>>({});

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const next = { ...formData, [e.target.name]: e.target.value };
        setFormData(next);
        // Re-validate as the user types once the field has been visited
        if (touched[e.target.name as keyof ContactForm]) {
            setErrors(getErrors(next));
        }
    };

    const handleBlur = (
        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setTouched((prev) => ({ ...prev, [e.target.name]: true }));
        setErrors(getErrors(formData));
    };

    const showError = (field: keyof ContactForm) =>
        touched[field] ? errors[field] : undefined;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationErrors = getErrors(formData);
        setErrors(validationErrors);
        setTouched({
            name: true,
            email: true,
            contact: true,
            address: true,
            subject: true,
            message: true,
        });
        if (Object.keys(validationErrors).length > 0) return;

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            const res = await fetch(`${BACKEND_URL}/contactus`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contactSchema.parse(formData)),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            toast.success("Message sent successfully!");
            setFormData(initialForm);
            setErrors({});
            setTouched({});
        } catch (err: any) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16 px-4">
            <div className="max-w-4xl mx-auto bg-gray-50 shadow-md rounded-lg p-8">
                <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                    Contact Us
                </h1>
                <p className="text-gray-600 mb-8">
                    Tell us about your business needs and we’ll get back to you.
                </p>

                <form onSubmit={handleSubmit} noValidate className="grid text-gray-900 grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Full Name"
                            aria-invalid={!!showError("name")}
                            className={inputClass(!!showError("name"))}
                        />
                        {showError("name") && (
                            <span className="text-sm text-red-600">{showError("name")}</span>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Business Email"
                            aria-invalid={!!showError("email")}
                            className={inputClass(!!showError("email"))}
                        />
                        {showError("email") && (
                            <span className="text-sm text-red-600">{showError("email")}</span>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <input
                            type="tel"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Contact Number"
                            aria-invalid={!!showError("contact")}
                            className={inputClass(!!showError("contact"))}
                        />
                        {showError("contact") && (
                            <span className="text-sm text-red-600">{showError("contact")}</span>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Company Address"
                            aria-invalid={!!showError("address")}
                            className={inputClass(!!showError("address"))}
                        />
                        {showError("address") && (
                            <span className="text-sm text-red-600">{showError("address")}</span>
                        )}
                    </div>

                    <div className="flex flex-col gap-1 md:col-span-2">
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Subject"
                            aria-invalid={!!showError("subject")}
                            className={inputClass(!!showError("subject"))}
                        />
                        {showError("subject") && (
                            <span className="text-sm text-red-600">{showError("subject")}</span>
                        )}
                    </div>

                    <div className="flex flex-col gap-1 md:col-span-2">
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Your Message"
                            rows={5}
                            aria-invalid={!!showError("message")}
                            className={inputClass(!!showError("message"))}
                        />
                        {showError("message") && (
                            <span className="text-sm text-red-600">{showError("message")}</span>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="md:col-span-2 bg-[#f85606] text-white py-3 rounded-md font-medium cursor-pointer transition"
                    >
                        {loading ? "Submitting..." : "Send Message"}
                    </button>

                    {success && <p className="md:col-span-2 text-green-600">{success}</p>}
                    {error && <p className="md:col-span-2 text-red-600">{error}</p>}
                </form>
            </div>
        </div>
    );
}
