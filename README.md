# Vivek Pawar — Full Stack Developer Portfolio

A modern, responsive, and recruiter-focused developer portfolio website built with **React**, **Vite**, and **Tailwind CSS**.

## 🌟 Key Features
- **Hero Section**: Catchy developer introduction, status badges, social links, and core tech stack strip.
- **Interactive Resume Modal & PDF Download**: In-browser clean resume preview with 1-click PDF download.
- **Featured Projects Showcase**:
  - **AI-Vet-Task**: MERN Stack + OpenRouter & NVIDIA NIM AI models with live Vercel link.
  - **JOBWALA**: Recruitment & ATS Backend System (GraphQL, TypeORM, MySQL, JWT, Jest).
  - **WeboDoctor Platform**: Custom WordPress Theme built from scratch without page builders.
- **Categorized Skills**: Interactive filterable skills grid (Languages, Frontend, Backend, Databases, CMS, Tools).
- **Work Experience Timeline**: Interactive career roadmap detailing WeboDoctor Inc. and Newrise Technosys.
- **Education & Certifications**: Academic degrees (C-DAC Pune, Sinhgad College) and industry simulation badges.
- **Contact Section**: Interactive direct contact form and direct WhatsApp/Email links.

---

## 🚀 Getting Started

### 1. Start the Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 2. Build for Production
```bash
npm run build
```
This generates the optimized, production-ready build in the `dist/` directory.

### 3. Deploy to Vercel
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Import the repo into [Vercel](https://vercel.com/) — it will auto-detect Vite and deploy in seconds!

---

## 📝 Updating Your Content
All personal info, skills, projects, and work experience are cleanly decoupled and located in:
👉 `src/data/portfolioData.js`

To update your downloadable resume:
👉 Replace `public/resume.pdf` with your latest PDF file.
