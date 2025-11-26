export interface Candidate {
  id: string;
  phone: string;
  birthDate: string;
  user: {
    id: string;
    email: string;
  };
}
