import { ErrorMessage, Field } from "formik";
import React from "react";
import { Tooltip } from "../../utils/Tooltip";


export const Input = ({ label, name, type = 'text', placeholder, required }: { label: string, name: string, type?: string, placeholder: string, required?: boolean }) => (
  <div>
    <label className="flex gap-1 text-sm font-medium text-gray-700 mb-2">
      {label} {required &&
        <Tooltip label="Required Field">
          <span className="text-red-500 text-lg">*</span>
        </Tooltip>}
    </label>
    <Field
      name={name}
      type={type}
      placeholder={placeholder}
      className="w-full text-gray-600 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
    />
    <ErrorMessage name={name} component="p" className="text-sm text-red-500 mt-1" />
  </div>
);

export const Select = ({ label, name, options, required }: { label: string, name: string, options: { value: string, label: string }[], required?: boolean }) => (
  <div>
    <label className="flex gap-1 text-sm font-medium text-gray-700 mb-2">
      {label} {required &&
        <Tooltip label="Required Field">
          <span className="text-red-500 text-lg">*</span>
        </Tooltip>}
    </label>
    <Field
      as="select"
      name={name}
      className="w-full px-4 py-3 text-gray-600 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
    >
      <option value="">Select {label.toLowerCase()}</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </Field>
    <ErrorMessage name={name} component="p" className="text-sm text-red-500 mt-1" />
  </div>
);

export const TextArea = ({ label, name, placeholder, rows = 4 }: { label: string, name: string, placeholder: string, rows?: number }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <Field
      as="textarea"
      name={name}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
    />
  </div>
);

export const Checkbox = ({ name, children }: { name: string, children: React.ReactNode }) => (
  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
    <Field
      type="checkbox"
      name={name}
      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
    />
    <label className="text-sm text-gray-700">{children}</label>
  </div>
);