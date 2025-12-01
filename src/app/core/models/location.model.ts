/**
 * Location type can be:
 * - High School
 * - Middle School
 * - Elementary School
 * - District Office
 * - Choice School
 * - Other
 */
export interface Location {
  id: string;
  name: string;
  type: string;
  address?: string;
  phone?: string;
  googleMapsUrl?: string;
  notes?: string;
}