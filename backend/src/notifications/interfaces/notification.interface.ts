export interface Notification {
  via(): string[]; // canaux : ['email', 'whatsapp']
  toEmail?(): {
    subject: string;
    htmlContent: string;
    textContent?: string;
  };
  toWhatsapp?(): { message: string };
}
