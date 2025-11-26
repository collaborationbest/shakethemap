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

interface Field {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number";
  initialValue: string | number;
  maxLength?: number;
}

interface MultiFieldEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: Record<string, string | number>) => Promise<void>;
  title: string;
  description?: string;
  fields: Field[];
}

export function MultiFieldEditModal({
  isOpen,
  onClose,
  onSave,
  title,
  description,
  fields,
}: MultiFieldEditModalProps) {
  const [values, setValues] = useState<Record<string, string | number>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Initialize values from fields
  useEffect(() => {
    if (isOpen) {
      const initialValues: Record<string, string | number> = {};
      fields.forEach((field) => {
        initialValues[field.name] = field.initialValue;
      });
      setValues(initialValues);
    }
  }, [isOpen, fields]);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSave(values);
      onClose();
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    const initialValues: Record<string, string | number> = {};
    fields.forEach((field) => {
      initialValues[field.name] = field.initialValue;
    });
    setValues(initialValues);
    onClose();
  };

  const handleChange = (fieldName: string, value: string, type?: "text" | "number") => {
    setValues((prev) => ({
      ...prev,
      [fieldName]: type === "number" ? (value === "" ? "" : Number(value)) : value,
    }));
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

        <div className="space-y-4 py-4">
          {fields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={field.name} className="font-semibold text-gray-900 text-lg">
                {field.label}
              </Label>
              <Input
                id={field.name}
                type={field.type || "text"}
                value={values[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value, field.type)}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
              />
              {field.maxLength && (
                <div className="text-right text-gray-500 text-sm">
                  {String(values[field.name] || "").length} / {field.maxLength} caractères
                </div>
              )}
            </div>
          ))}
        </div>

        <DialogFooter className="flex gap-3 pt-4 sm:space-x-0">
          <Button variant="ghost" onClick={handleClose} disabled={isLoading} size="lg">
            Annuler
          </Button>
          <Button onClick={handleSave} disabled={isLoading} size="lg">
            {isLoading ? "Sauvegarde..." : "Sauvegarder"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
