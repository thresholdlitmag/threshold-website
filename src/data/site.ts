/**
 * Site-wide settings you may want to change without touching any page code.
 *
 * Everything in this file is plain text — edit the value between the
 * quotes, save, and the whole site updates.
 */

/**
 * ── PASTE THE GOOGLE FORM LINK HERE ──────────────────────────────────
 *
 * Open your submissions Google Form, click "Send", choose the link tab
 * (the chain icon), and copy the address. It looks like:
 *
 *   https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform
 *
 * Replace the placeholder below with that address, keeping the quotes.
 * Both the Submit page button and the Shadwell page button use it.
 *
 * While the placeholder is still here, the buttons stay visible but are
 * shown as "coming soon" and cannot be clicked — so nobody lands on a
 * broken link before the form is ready.
 */
export const SUBMISSION_FORM_URL = "https://tinyurl.com/threshold2627";

/** True once a real link has been pasted in above. */
export const submissionFormReady =
  SUBMISSION_FORM_URL.startsWith("http");

/** Where submission questions should go. */
export const CONTACT_EMAIL = "thresholdlitmag@gmail.com";

/**
 * ── PASTE THE FORMSPREE FORM ID HERE ─────────────────────────────────
 *
 * The Contact page form sends its messages through Formspree, which
 * emails each one to whatever address owns the Formspree form.
 *
 * Sign in at formspree.io (use the magazine's email so messages land
 * there), create a new form, and copy its endpoint. It looks like:
 *
 *   https://formspree.io/f/xyzabcde
 *
 * Paste just the last part — "xyzabcde" — between the quotes below.
 *
 * While this is empty, the form still shows, but sending it tells the
 * visitor it isn't connected yet and points them to CONTACT_EMAIL, so
 * nobody thinks a message went through when it didn't.
 */
export const FORMSPREE_FORM_ID = "mgayndjk";

/** True once a Formspree form ID has been pasted in above. */
export const contactFormReady = FORMSPREE_FORM_ID.trim() !== "";
