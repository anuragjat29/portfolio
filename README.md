# Anurag Jat — Portfolio

An editorial, content-first personal portfolio built with plain HTML, CSS, and vanilla JavaScript (no frameworks, no build step). Ready to host as a static site on GitHub Pages, Vercel, or Netlify.

## Files

```text
Portfolio/
├── index.html          # Semantic HTML layout (Navbar, Hero, About, Projects, Skills, DSA, Education, Contact, Footer)
├── style.css           # Warm off-white editorial light theme (#F4F2EA) + dark mode toggle
├── script.js           # Centralized PORTFOLIO_DATA + theme, nav, observers, count-up, copy email
├── README.md           # Local preview, placeholder replacement, and deployment guide
└── assets/
    ├── favicon.svg             # Editorial AJ monogram favicon
    ├── Anurag_Jat_Resume.pdf   # Resume PDF (linked from Hero Download Resume button)
    ├── prism.png               # (Add Prism screenshot here)
    ├── documind.png            # DocuMind screenshot
    └── clickcart.png           # Click & Cart screenshot
```

---

## 1. Run Locally

Start a lightweight local static server from the project root:

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

*(Alternatively, open `index.html` with the VS Code Live Server extension.)*

---

## 2. Replace Placeholders & Add Assets

### Add Files to `assets/`
Place these files inside `assets/` using the exact filenames:
- `assets/Anurag_Jat_Resume.pdf`
- `assets/prism.png`
- `assets/documind.png`
- `assets/clickcart.png`

*(Until screenshots are added, each project frame automatically shows a clean editorial placeholder.)*

### Update Links & Project Data in `script.js`
Edit `PORTFOLIO_DATA` at the top of `script.js`:

```js
const PORTFOLIO_DATA = {
  email: "anuragjaat1507@gmail.com",
  emailjs: {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
  },
  links: {
    resume: "assets/Anurag_Jat_Resume.pdf",
    github: "https://github.com/anuragjat29",
    linkedin: "https://linkedin.com/in/anurag-jat-835401382",
    leetcode: "https://leetcode.com/u/Anuragjat/",
    email: "mailto:anuragjaat1507@gmail.com",

    prismLive: "https://prism-iw67.onrender.com/",
    prismGithub: "https://github.com/anuragjat29",
    documindLive: "https://documind--rag.streamlit.app/",
    documindGithub: "https://github.com/anuragjat29/DocuMind-Rag",
    clickcartLive: "https://github.com/anuragjat29/click-and-cart",
    clickcartGithub: "https://github.com/anuragjat29/click-and-cart"
  },
  // ...
};
```

### Enable EmailJS Contact Form
1. Create a free account at [emailjs.com](https://www.emailjs.com/) and add an Email Service (e.g., Gmail).
2. In your **Contact Us** Email Template, keep variables like `{{title}}`, `{{name}}`, `{{email}}`, `{{time}}`, and `{{message}}` (the portfolio sends all of them).
3. Copy your **Public Key** (`Account`), **Service ID** (`Email Services`), and **Template ID** (`Email Templates → Settings`) into `PORTFOLIO_DATA.emailjs` at the top of `script.js`.
*(Until those 3 keys are added, submitting the form automatically opens a prefilled `mailto:` draft.)*

### Update Open Graph URL in `index.html`
Once deployed, replace `YOUR_PORTFOLIO_URL` in `index.html`:
```html
<meta property="og:url" content="https://your-portfolio-url.com">
```

---

## 3. Deploy

### GitHub Pages
1. Push this folder to a GitHub repository (`main` branch).
2. Open **Settings → Pages** in your repository.
3. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.

### Vercel
1. Push this folder to GitHub.
2. On [vercel.com](https://vercel.com), click **Add New → Project** and import your repository.
3. Leave **Framework Preset** as **Other** and **Build Command** empty, then click **Deploy**.

### Netlify
1. Drag and drop the `Portfolio` folder into [app.netlify.com](https://app.netlify.com), or connect your GitHub repository with an empty build command and publish directory `.`.
