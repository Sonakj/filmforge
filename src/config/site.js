/**
 * ─────────────────────────────────────────────────────────────
 *  FILMFORGE — SITE CONFIGURATION
 *  Every contact detail, link and integration lives in this file.
 *  Leave a value as an empty string ('') to hide it from the site.
 *  Nothing here is invented: blank values are simply not shown.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  brand: {
    name: 'FILMFORGE',
    tagline: 'MADE TO MAKE AN IMPACT.',
    // Generated from brand-source/filmforge-logo-original.png by `npm run brand`
    logo: 'brand/filmforge-logo.webp',
    emblem: 'brand/filmforge-emblem.webp',
    wordmark: 'brand/filmforge-wordmark.webp',
  },

  contact: {
    person: 'KARTHIK KUMAR',
    role: '', // e.g. 'Founder & Creative Director' — shown under the name when filled in
    phone: '', // e.g. '+91 98765 43210' — shown (and made tappable) only when filled in
    email: '', // e.g. 'hello@yourdomain.com' — shown only when filled in
    location: '', // e.g. 'Bengaluru, India'
  },

  // Add a full profile URL to show that link in the footer. Empty entries are hidden.
  social: {
    instagram: '',
    youtube: '',
    linkedin: '',
    vimeo: '',
    x: '',
  },

  /**
   * ENQUIRY FORM
   * The form validates input but does NOT send anywhere until `endpoint` is set.
   * Works with any service that accepts a JSON POST, e.g. Formspree
   * ('https://formspree.io/f/XXXXXXX'), Getform, Basin, or your own API.
   * Leave '' and visitors see a clear "not connected yet" notice — never a fake success.
   */
  enquiry: {
    endpoint: '',
    // Extra headers your service may need (avoid putting secret keys in frontend code).
    headers: { Accept: 'application/json' },
  },

  /**
   * SHOWREEL
   * Set `src` to a real video file (e.g. 'media/filmforge-showreel.mp4') or a
   * hosted MP4 URL. While empty, a clearly labelled animated placeholder plays.
   */
  showreel: {
    src: '',
    poster: '',
  },
};
