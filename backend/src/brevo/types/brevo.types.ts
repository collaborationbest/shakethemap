export interface EmailRecipient {
  email: string;
  name?: string;
}

export interface EmailAttachment {
  content: string; // base64 encoded content
  name: string;
}

export interface SendEmailRequest {
  to: EmailRecipient[];
  cc?: EmailRecipient[];
  bcc?: EmailRecipient[];
  subject?: string;
  htmlContent?: string;
  textContent?: string;
  sender?: EmailRecipient;
  replyTo?: EmailRecipient;
  attachment?: EmailAttachment[];
  headers?: Record<string, string>;
  templateId?: number;
  params?: Record<string, any>;
  tags?: string[];
}

export interface SendEmailResponse {
  messageId: string;
}

export interface CreateContactRequest {
  email: string;
  attributes?: Record<string, any>;
  emailBlacklisted?: boolean;
  smsBlacklisted?: boolean;
  listIds?: number[];
  updateEnabled?: boolean;
  smtpBlacklistSender?: string[];
}

export interface CreateContactResponse {
  id: number;
}

export interface UpdateContactRequest {
  attributes?: Record<string, any>;
  emailBlacklisted?: boolean;
  smsBlacklisted?: boolean;
  listIds?: number[];
  unlinkListIds?: number[];
  smtpBlacklistSender?: string[];
}

export interface ContactInfo {
  email: string;
  id: number;
  emailBlacklisted: boolean;
  smsBlacklisted: boolean;
  createdAt: string;
  modifiedAt: string;
  attributes: Record<string, any>;
  listIds: number[];
  statistics: {
    messagesSent: Array<{
      campaignId: number;
      eventTime: string;
    }>;
    messagesOpened: Array<{
      campaignId: number;
      count: number;
      eventTime: string;
    }>;
    messagesClicked: Array<{
      campaignId: number;
      count: number;
      eventTime: string;
      url: string;
    }>;
    transacAttributes: Array<{
      orderDate: string;
      orderPrice: number;
      orderItems: string[];
    }>;
  };
}

export interface BrevoError {
  code: string;
  message: string;
}

export interface BrevoListInfo {
  id: number;
  name: string;
  totalBlacklisted: number;
  totalSubscribers: number;
  uniqueSubscribers: number;
  folderId?: number;
  createdAt: string;
  campaignStats: {
    campaignsSent: number;
    openRate: number;
    clickRate: number;
  };
  dynamicList: boolean;
}

export interface BrevoTemplate {
  id: number;
  name: string;
  subject: string;
  isActive: boolean;
  testSent: boolean;
  sender: EmailRecipient;
  templateType: "transactional" | "campaign";
  createdAt: string;
  modifiedAt: string;
  tag?: string;
  htmlContent?: string;
  attachmentUrl?: string;
}

export interface BrevoAccountInfo {
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  address: {
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
  plan: {
    type: string;
    creditsType: string;
    credits: number;
    creditsUsed: number;
  };
  relay: {
    enabled: boolean;
    data: {
      userName: string;
      relay: string;
      port: number;
    };
  };
  marketingAutomation: {
    enabled: boolean;
    creditsUsed: number;
  };
}
