/* DraftGuard settings for the GitHub Pages version.
   This file is public. Never put an API key in it. */
window.DG_CONFIG = {
  // The same app hosted on Claude. Signed-in Claude users can use DraftGuard Assist there.
  // Share it from claude.ai (Share > anyone with the link) before giving this link to APCO.
  claudeLink: 'https://claude.ai/artifact/6CyTpWBy3aLZSr7BY8Ls2T',

  // Optional trial server (see worker/README.md). Paste its URL here, for example
  // 'https://draftguard-assist.<your-subdomain>.workers.dev'. Leave empty to skip it.
  assistantEndpoint: '',

  // When true, visitors must type the trial code you give them before the trial server answers.
  trialCodeRequired: true,

  // Claude model used by the own-key option and asked for from the trial server.
  model: 'claude-opus-5-5'
};
