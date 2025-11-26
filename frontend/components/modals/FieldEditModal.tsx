"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TextAreaAI } from "@/features/ai/components/TextAreaAI";

interface FieldEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (value: string) => Promise<void>;
  title: string;
  description?: string;
  fieldLabel: string;
  fieldType?: "input" | "textarea";
  placeholder?: string;
  initialValue?: string;
  maxLength?: number;
  context?: string;
}

export function FieldEditModal({
  isOpen,
  onClose,
  onSave,
  title,
  description,
  fieldLabel,
  fieldType = "input",
  placeholder = "",
  initialValue = "",
  maxLength,
  context,
}: FieldEditModalProps) {
  const [value, setValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);

  // Reset value when modal opens/closes or initialValue changes
  useEffect(() => {
    if (isOpen) {
      setValue(initialValue);
    }
  }, [isOpen, initialValue]);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSave(value);
      onClose();
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setValue(initialValue); // Reset to initial value on close
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl" style={{ borderRadius: "32px" }}>
        <DialogHeader>
          <DialogTitle className="text-center font-bold text-2xl text-gray-900">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-center text-gray-600 text-sm">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="space-y-3 py-4">
          {fieldType === "textarea" ? (
            <TextAreaAI
              label={fieldLabel}
              value={value}
              onChange={setValue}
              placeholder={placeholder}
              maxLength={maxLength}
              context={context}
            />
          ) : (
            <>
              <Label htmlFor="fieldInput">{fieldLabel}</Label>
              <Input
                id="fieldInput"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                maxLength={maxLength}
              />
            </>
          )}

          {/* Character count */}
          {maxLength && fieldType !== "textarea" && (
            <div className="text-right text-gray-500 text-sm">
              {value.length} / {maxLength} caractères
            </div>
          )}
        </div>

        <DialogFooter className="flex gap-3 pt-4 sm:space-x-0">
          <Button variant="ghost" size="lg" onClick={handleClose} disabled={isLoading}>
            Annuler
          </Button>
          <Button onClick={handleSave} size="lg" disabled={isLoading}>
            {isLoading ? "Sauvegarde..." : "Sauvegarder"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
