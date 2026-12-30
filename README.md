# Blue Sky Technologies — Developer Website

Official developer showcase website for **Blue Sky Technologies**, highlighting our live Google Play release (**QR Scanner Generator**), our 4 apps currently in Google Play closed testing (**RaptorAI**, **Stacko**, **PaperPing**, and **TypeRush**), their privacy policies, and the root-level `app-ads.txt` record for Google AdMob verification.

Built with **Vite + React + TypeScript** — ready to deploy on **Netlify (free tier)** or **GitHub Pages**.

---

## Apps & Status

| App | Package ID | Status | Ads | Privacy Policy |
| :--- | :--- | :--- | :--- | :--- |
| **QR Scanner Generator** | `com.bs.qrscannergenerator` | [Live on Play Store](https://play.google.com/store/apps/details?id=com.bs.qrscannergenerator) | Ad-free | [Google Sites](https://sites.google.com/view/qrsg/home) |
| **RaptorAI** | `com.raptorai` | Closed Testing | Ad-free | [RaptorAI-PrivacyPolicy](https://blueskytechnologies06-creator.github.io/RaptorAI-PrivacyPolicy/) |
| **Stacko** | `com.stacko` | Closed Testing | AdMob | [stacko-privacy-policy](https://blueskytechnologies06-creator.github.io/stacko-privacy-policy/) |
| **PaperPing** | `com.paperping` | Closed Testing | AdMob | [paperping-privacy-policy](https://blueskytechnologies06-creator.github.io/paperping-privacy-policy/) |
| **TypeRush** | `com.typerush` | Closed Testing | AdMob | [TypeRush-PrivacyPolicy](https://blueskytechnologies06-creator.github.io/TypeRush-PrivacyPolicy/) |

- **Verified `app-ads.txt`:** `public/app-ads.txt` (built to `/app-ads.txt` in `dist/`)
  ```txt
  google.com, pub-2724470433317200, DIRECT, f08c47fec0942fa0
  ```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploy to GitHub Pages (Included Workflow)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`:

1. Push to `main`.
2. In GitHub repo **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Wait for the workflow to deploy `dist/` directly to `https://blueskytechnologies06-creator.github.io/`.

---

## Deploy to Netlify (Free Hosting)

This repo includes a pre-configured `netlify.toml` (build command, publish directory `dist`, proper `text/plain` header for `/app-ads.txt`, security headers, and SPA redirects).

1. Go to [app.netlify.com](https://app.netlify.com/) → **Add new site** → **Import an existing project**.
2. Select `blueskytechnologies06-creator/blueskytechnologies06-creator.github.io`.
3. Netlify auto-detects `netlify.toml` (`npm run build` → `dist`). Click **Deploy site**.
4. Verify `https://<your-site>.netlify.app/app-ads.txt` returns `google.com, pub-2724470433317200, DIRECT, f08c47fec0942fa0`.

---

## Contact

- **Publisher:** Blue Sky Technologies
- **Email:** [blueskytechnologies06@gmail.com](mailto:blueskytechnologies06@gmail.com)
