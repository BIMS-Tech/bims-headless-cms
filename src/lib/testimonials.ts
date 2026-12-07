/**
 * Client testimonials for the homepage carousel.
 *
 * Only publish what each client approved. Some clients agree to be credited by
 * organization only: for those, put the organization in `name` and leave
 * `position` and `company` unset, so no individual's name or title appears on
 * the site.
 *
 * The homepage hides the whole section when this array is empty.
 */
export interface Testimonial {
  /** The quote itself, without quotation marks: the carousel draws its own. */
  quote: string;
  /** Person credited, or the organization when the client asked for company name only. */
  name: string;
  /** Shown in the avatar circle in place of a photo. */
  initials: string;
  /** Job title. Omit for company-name-only credits. */
  position?: string;
  /** Organization. Omit when `name` already is the organization. */
  company?: string;
  industry: string;
  /** The BIMS product or service the testimonial is about. */
  service: string;
  /** 0–5 in half steps: the client's "likely to recommend" score ÷ 20. */
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Good and friendly exchange of inquiry and answer.',
    name: 'Romano C. Flavio',
    initials: 'RF',
    position: 'General Ledger Supervisor',
    company: 'Valle Verde Country Club Inc.',
    industry: 'Sports',
    service: 'GiyaPay',
    rating: 4.5, // 90% likely to recommend
  },
  {
    // The client approved its organization name only: no contact name or title.
    quote: "You should try this payment portal, it's tested.",
    name: 'Indiana Aerospace University',
    initials: 'IAU',
    industry: 'Education',
    service: 'GiyaPay',
    rating: 5, // 100% likely to recommend
  },
];
