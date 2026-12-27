# DZMS website

React 18, Vite and Tailwind CSS 3. Three pages: home, privacy policy and terms of service.

    npm install
    npm run dev
    npm run build      # output in dist/

## Before going live

1. Open `src/data/company.js` and fill in the CIN, GSTIN, registered office, office hours, privacy contact and court city. Empty values are not shown.
2. Add `legalName` only if it matches your registration certificate.
3. Have a lawyer review `src/pages/Privacy.jsx` and `src/pages/Terms.jsx`.
4. Send one test enquiry and confirm it arrives. EmailJS settings are in `src/emailConfig.js`.
5. If the domain is not dzms.co.in, change it in the three HTML files, `public/robots.txt` and `public/sitemap.xml`.

Services, projects, FAQ and other content are in `src/data/`.

Add confirmed client projects in `src/data/portfolio.js`. The section stays hidden until then.
