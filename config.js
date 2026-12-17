/* =====================================================================
   Edvance Pathways questionnaire: SETTINGS
   Edit this file only. You do not need to touch index.html.
   Keep config.js in the same folder as index.html.
   ===================================================================== */
window.EDVANCE_CONFIG = {

  // Your n8n PRODUCTION webhook URL (the one that contains /webhook/, not /webhook-test/).
  webhook: 'https://YOUR-N8N-DOMAIN/webhook/student-form',

  // The public address of this form, for example 'https://dpgrock.github.io/edvance_pathways/'.
  // Used for the "Start a new questionnaire" link on the thank-you page.
  // In n8n, the Webhook node's Allowed Origins and the Respond to Webhook node's
  // Access-Control-Allow-Origin header should be the site part of this address,
  // for example 'https://dpgrock.github.io' (or * while testing). Leave '' to use the current page.
  formUrl: '',

  // TEST MODE: true = required fields are NOT enforced and you can jump to any section.
  // Set to false before giving the form to students.
  testMode: true,

  // Maximum combined size of all uploaded documents, in MB.
  // (Your n8n server and reverse proxy must allow at least this much.)
  maxUploadMB: 20,

  // Admissions email addresses (shown on the form and used by "Open email to Edvance").
  emails: ['info@edvancepathways.com', 'niroshi@edvancepathways.com'],

  // Phone / WhatsApp numbers shown on the thank-you page and the printed copy.
  phones: [
    { label: 'New Zealand', number: '+64 21 520 308' },
    { label: 'Sri Lanka',   number: '+94 71 2600 661' }
  ],

  // Company website.
  website: 'https://www.edvancepathways.com',

  // Version/date of the privacy notice, recorded on every submission.
  privacyVersion: '6 November 2026'
};
