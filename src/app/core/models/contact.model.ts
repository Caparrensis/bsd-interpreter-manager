export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  mobilePhone?: string;
  title?: string;
  comments?: string;
}