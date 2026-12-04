/** A degree (with a study period) or a certification (startDate = endDate = issue date). */
export interface Education {
  kind: 'degree' | 'certification';
  title: string;
  institution: string;
  startDate: string;
  /** Missing or null = still studying. For certifications, the same as startDate. */
  endDate?: string | null;
  description?: string;
  /** Link to verify the credential (diploma record, Credly, Coursera...). */
  credentialUrl?: string;
  skills?: string[];
}
