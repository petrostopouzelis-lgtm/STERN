/** Shared between the accessibility menu (client) and the root layout (server). */

export const A11Y_STORAGE_KEY = "stern-a11y";

/** Text-size slider range in percent. Only text scales (see --text-scale in styles/tokens.css). */
export const TEXT_SIZE = { min: 100, max: 130, step: 10 };

/** Inline script for <head>: applies saved accessibility settings before first paint. */
export const a11yBootScript = `try{var s=JSON.parse(localStorage.getItem("${A11Y_STORAGE_KEY}")||"null");if(s){var r=document.documentElement;if(s.contrast)r.dataset.contrast="high";if(s.animations===false)r.dataset.motion="off";var t=Math.min(Math.max(+s.textSize||100,${TEXT_SIZE.min}),${TEXT_SIZE.max});if(t!==100)r.style.setProperty("--text-scale",t/100);}}catch(e){}`;
