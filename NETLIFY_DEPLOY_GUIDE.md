# Netlify deployment guide

## 1. Upload
1. Sign in to your Netlify account.
2. Open https://app.netlify.com/drop (or choose Add new site → Deploy manually).
3. Upload this ZIP file or drag the extracted `The_Visibility_Co_Netlify` folder. The uploaded root must contain `index.html`, `styles.css`, `script.js`, `netlify.toml` and the `assets` folder directly.
4. Wait for Netlify to finish. It will assign a `*.netlify.app` address.

No build command or publish directory configuration is required; `netlify.toml` sets the publish directory to the site root.

## 2. Turn on and verify the quick enquiry form
1. In the Netlify site dashboard, open Forms.
2. If prompted, enable form detection.
3. Trigger a new deploy (Deploys → Trigger deploy → Deploy site) so Netlify scans the HTML forms.
4. Open Forms and confirm `quick-introduction` appears.
5. Open Site configuration / Notifications (or Forms notifications, depending on the current dashboard layout) and add an email notification for new form submissions to `thevisibilityco2@gmail.com`.
6. Submit a test enquiry from the live website. Confirm it appears in Netlify Forms and the notification arrives by email.

The website contains the form markup, but email notifications cannot be activated from this ZIP alone. The dashboard steps above are required.

## 3. Check the Typeform project enquiry
The full project enquiry button opens: https://form.typeform.com/to/jIE2BBLv
Open the live form once after deployment to confirm it still loads and accepts responses.

## 4. Final checks
- Test every navigation link and all service pages.
- Open the video gallery and test playback on desktop and mobile.
- Submit the quick introduction form.
- Check email, WhatsApp and social links.
- Review project claims, attribution, client approvals and team-photo permissions.
- Add a sitemap using the exact Netlify hostname once assigned.

## 5. Domain
A custom domain is optional. The Netlify subdomain works without buying a domain. Connect a custom domain later if desired.
