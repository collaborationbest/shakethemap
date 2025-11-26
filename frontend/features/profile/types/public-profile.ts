export interface PublicProfile {
  id: string;

  //--------------------------------
  // EXPÉRIENCE PROFESSIONNELLE
  //--------------------------------

  yearsOfExperience?: number;
  diploma?: string;
  skills?: string;
  cvUrl?: string; // URL du CV uploadé

  //--------------------------------
  // INFORMATIONS COMPLEMENTAIRES
  //--------------------------------
  background?: string; // Parcours professionnel
  motivations?: string;
  strengths?: string; // Points forts
  expectations?: string; // Attentes du poste

  //--------------------------------
  // OTHER INFORMATION
  //--------------------------------

  firstName: string;
  lastName: string;
  picture?: string;
  publicDescription?: string;
}
