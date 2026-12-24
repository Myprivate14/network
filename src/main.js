/* Application entry point (Vite).
   Each module runs for its side effects: content/data files attach their
   data to `window`, then app.js boots the UI. Import order matters. */
import './js/data.js';            // window.PORTFOLIO  — all site content
import './js/visuals.js';         // window.VISUALS    — generated SVG visuals
import './js/details-core.js';    // window.DETAILS_CORE
import './js/details-more.js';    // window.DETAILS_MORE
import './js/certifications.js';  // window.CERTIFICATES — 15 credentials
import './js/app.js';             // renders the page and binds interactions
