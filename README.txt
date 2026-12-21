WAYNE HOWARD MEDIA — GITHUB PAGES LAUNCH BUILD

FILES & STRUCTURE
index.html          Home (Hero animation, 4 service pillars, Originals highlight, Studio photo preview, Lessons CTA, Contact form)
services.html       Social Media Advertising & Engagement Automation + CRM & Sales Backbone
studio.html         Recording & Production (solo/songwriters/duos + optional full instrumentation), photo gallery & collages, complete gear list, live Acuity Studio scheduler
lessons.html        Private Music Lessons (Guitar, Bass, Academic Percussion, Voice, Recording/Production), rate & monthly bundle schedule, live Acuity Lessons scheduler
content.html        Wayne Howard Originals — 5 embedded top-performing YouTube releases
assets/styles.css   Shared stylesheet across all 5 pages
assets/app.js       Mobile navigation & inquiry topic pre-selection
assets/*.svg        Original vector graphics
assets/logo.png     Header logo (transparent circular PNG)
assets/favicon.png  Browser tab icon
assets/wh-system-boot.mov       Homepage standalone hero centerpiece animation
assets/images/      Optimized studio & equipment photos and collages

LIVE INTEGRATIONS INCLUDED
- Acuity Scheduling + Stripe (lessons.html#book): Pre-filtered to the "Lessons" category.
- Acuity Scheduling + Stripe (studio.html#book): Pre-filtered to the "Studio Recording & Production" category.

DEPLOYING TO GITHUB PAGES
1. Unzip this folder so index.html sits directly at the root of your repository (not inside a nested subfolder).
2. Push all files and the assets/ folder to your GitHub repository (e.g., main branch).
3. In GitHub: go to Settings -> Pages -> Source: "Deploy from a branch" -> select "main" and "/ (root)" -> Save.

OPTIONAL POST-LAUNCH UPDATES
- HubSpot Tracking (all 5 HTML files): Search for "HUBSPOT TRACKING CODE" near the bottom of each HTML file and paste your HubSpot tracking script.
- Contact Form (index.html): Currently submits via mailto:WayneHowardMedia@gmail.com. Once HubSpot is live, swap the <form> tag for your HubSpot Form embed if desired.
- Lesson Packages (lessons.html): Once you create Packages in Acuity, we can add a direct "Buy a Monthly Package" button right inside the Monthly Package Bundles card.
