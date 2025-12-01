export interface UserSettings {
  hourlyRate: number;
  emailAddress: string;
  notificationPreferences?: {
    billingReminders?: boolean;
    paymentAlerts?: boolean;
  };
}