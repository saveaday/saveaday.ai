export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.saveaday.ai";
export const CONTACT_EMAIL = "hello@saveaday.ai";
export const SITE_URL = "https://www.saveaday.ai";

// Enable the self-service CTA only when a questionnaire destination is configured.
export const GET_STARTED_URL = process.env.NEXT_PUBLIC_SELF_SERVICE === "enabled" ? "https://checkout.saveaday.ai/pricing" : null;
