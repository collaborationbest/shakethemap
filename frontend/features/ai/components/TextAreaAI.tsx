import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { aiService } from "../services/aiService";

interface TextAreaAIProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange"> {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  helperText?: string;
  context?: string;
  ref?: React.Ref<HTMLTextAreaElement>;
}

export const TextAreaAI: React.FC<TextAreaAIProps> = ({
  label,
  helperText,
  value,
  onChange,
  context,
  ref,
  ...props
}) => {
  const [loading, setLoading] = useState(false);

  const handleAISuggestion = async () => {
    if (!value || value.length < 3) return;

    try {
      setLoading(true);
      const suggestion = await aiService.getAISuggestions(value, context);
      if (suggestion) {
        onChange(suggestion);
      }
    } catch (err) {
      console.error("Error getting AI suggestion:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {label && <div className="font-semibold">{label}</div>}
      <Textarea {...props} value={value} onChange={(e) => onChange(e.target.value)} />
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleAISuggestion}
          disabled={loading || !value || value.length < 3}
          className="flex items-center gap-1 whitespace-nowrap rounded-md border bg-green-600 px-2 py-1 text-sm text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg
                className="h-3 w-3 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              AI
            </>
          ) : (
            <>✨ AI</>
          )}
        </button>
      </div>
      {helperText && <span className="text-gray-500 text-sm">{helperText}</span>}
    </div>
  );
};
