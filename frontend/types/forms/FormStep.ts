export interface FormStep {
  id: string;
  fields: string[]; // Noms des champs pour la validation
  isRecap?: boolean;
  optional?: boolean;
  completed?: boolean;
}
