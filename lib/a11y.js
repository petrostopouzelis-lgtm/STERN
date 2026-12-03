/** Shared between the accessibility menu (client) and the root layout (server). */

export const A11Y_STORAGE_KEY = "stern-a11y";

/** Inline script for <head>: applies saved accessibility settings before first paint. */
export const a11yBootScript = `try{var s=JSON.parse(localStorage.getItem("${A11Y_STORAGE_KEY}")||"null");if(s){var r=document.documentElement;if(s.contrast)r.dataset.contrast="high";if(s.animations===false)r.dataset.motion="off";if(s.textSize&&s.textSize!==100)r.style.fontSize=s.textSize+"%";}}catch(e){}`;
