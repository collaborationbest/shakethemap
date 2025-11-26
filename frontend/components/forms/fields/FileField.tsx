// components/forms/fields/FileField.tsx
"use client";

import { forwardRef } from "react";
import type { z } from "zod";
import { FileIconSVG } from "@/assets/icons/file-icon";

interface FileFieldProps {
  name: string;
  label: string;
  value?: File | null;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  accept?: string;
  helpText?: string;
  onChange: (file: File | null) => void;
  className?: string;
}

export const FileField = forwardRef<HTMLInputElement, FileFieldProps>(
  (
    { name, label, value, error, required, accept = "image/*", helpText, onChange, className = "" },
    ref,
  ) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] || null;
      onChange(file);
    };

    const handleRemoveFile = () => {
      onChange(null);
    };

    return (
      <div className={`space-y-2 ${className}`}>
        <label
          htmlFor={name}
          className="block font-medium text-gray-700 text-sm dark:text-gray-300"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>

        <div className="relative">
          <input
            ref={ref}
            type="file"
            id={name}
            name={name}
            accept={accept}
            onChange={handleFileChange}
            className="block w-full rounded-lg border border-gray-300 p-2 text-gray-500 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700 file:text-sm hover:file:bg-blue-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:file:bg-blue-900 dark:file:text-blue-300 dark:hover:file:bg-blue-800"
          />

          {value && (
            <div className="mt-2 flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {typeof value === "string" ? (
                    <div>
                      {accept.includes("image/") ? (
                        <div>
                          <img
                            src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${value}`}
                            alt="Preview"
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-600">
                          <FileIconSVG />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div>
                      {value.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(value)}
                          alt="Preview"
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-600">
                          <FileIconSVG />
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {typeof value !== "string" ? (
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-gray-900 text-sm dark:text-white">
                      {value.name}
                    </p>
                    <p className="text-gray-500 text-sm dark:text-gray-400">
                      {(value.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <p className="truncate font-medium text-gray-900 text-sm dark:text-white">
                    {value}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="flex-shrink-0 p-1 text-gray-400 transition-colors hover:text-red-500 dark:hover:text-red-400"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        {helpText && <p className="text-gray-500 text-sm dark:text-gray-400">{helpText}</p>}

        {error && (
          <p className="text-red-600 text-sm dark:text-red-400">{error.errors[0]?.message}</p>
        )}
      </div>
    );
  },
);

FileField.displayName = "FileField";
