# 🌐 Nur Hasan Rakib - Developer Portfolio

A modern and fully responsive personal portfolio website built with **Next.js 15**, **React.js**, **Tailwind CSS v4**, **Framer Motion**, and **EmailJS**.

This portfolio showcases my projects, technical skills, education, certificates, and contact information with smooth animations and a professional user interface.

---

## 🚀 Live Demo

🔗 https://portfolio-omega-umber-56.vercel.app/

---

## 📸 Features

- ✨ Smooth scroll animations with Framer Motion
- 🧑‍💻 Hero section with typing effect
- 📂 Dynamic projects loaded from JSON data
- 🔐 Password-protected GitHub repository links
- 📄 Downloadable resume
- 📧 Functional contact form with EmailJS
- 🔔 Toast notifications using react-hot-toast
- 📱 Fully responsive design
- 🌙 Modern glassmorphism UI

---

## 🛠️ Tech Stack

### Frontend
- Next.js 15
- React.js
- Tailwind CSS v4
- DaisyUI
- Framer Motion

### Backend / Services
- EmailJS

### Utilities
- React Hot Toast
- React Icons

---

## 📁 Project Structure

```bash
src/
├── app/
│   ├── projects/
│   │   └── [id]/
│   │       └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Education.jsx
│   ├── Certificates.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
│
├── data/
│   └── projects.json
│
public/
├── profilepic.jpeg
├── my-professional-cv.pdf
└── project-images/
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/nhrakib777-coder/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_GITHUB_PASSWORD=your_secret_password
```

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 📂 Projects Data Format

Projects are loaded from `src/data/projects.json`.

```json
{
  "id": 1,
  "name": "SkillSphere",
  "description": "A modern learning platform.",
  "image": "/project-images/skillsphere.png",
  "liveLink": "https://example.com",
  "githubLink": "https://github.com/username/repo",
  "techStack": ["Next.js", "Tailwind CSS", "MongoDB"],
  "challenges": "Authentication and route protection.",
  "improvements": "Add payment integration."
}
```

---

## 📧 Contact Form Setup

This project uses EmailJS.

1. Create an account at https://www.emailjs.com/
2. Create a service and email template.
3. Copy your credentials to `.env.local`.

---

## 🎨 Customization

Update the following files to personalize the portfolio:

- `src/components/Hero.jsx`
- `src/components/About.jsx`
- `src/components/Skills.jsx`
- `src/data/projects.json`
- `public/my-professional-cv.pdf`

---

## 🚀 Deployment

This project is optimized for deployment on Vercel.

### Deploy with Vercel

```bash
npm run build
```

Then deploy using https://vercel.com/

---

## 👨‍💻 Author

**Nur Hasan Rakib**

- GitHub: https://github.com/nhrakib777-coder
- LinkedIn: https://www.linkedin.com/in/nrakib/
- Email: rakibnh93@gmail.com

---

## 📄 License

This project is open source and available under the MIT License.

---

## ⭐ Support

If you like this project, please give it a ⭐ on GitHub.
