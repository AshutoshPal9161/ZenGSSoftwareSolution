# ZenGs Software Solution – Official Company Website

**Innovate • Develop • Grow**

A modern, responsive corporate website for **ZenGs Software Solution**, an IT services and software development company. The website showcases company services, products, projects, career opportunities, and contact information through a professional user interface.

---

## 🚀 Project Overview

ZenGs Software Solution's official website is designed to establish a professional online presence and provide visitors with information about the company's services, expertise, projects, and career opportunities.

The project uses React.js for the frontend and is planned to integrate with a Django REST Framework backend and MySQL database.

## 🎨 Brand Identity

| Element | Details |
|---|---|
| Company Name | ZenGs Software Solution |
| Tagline | Innovate • Develop • Grow |
| Primary Color | `#087CF0` |
| Dark Navy | `#0B1B40` |
| Accent Orange | `#FF9500` |
| Background | `#F5F8FC` |
| Font | Modern sans-serif |

## ✨ Website Features

### Public Website
- Modern and responsive homepage
- Company introduction and About Us
- IT services showcase
- Products and solutions
- Portfolio and project showcase
- Industries served
- Careers and job listings
- Job application interface
- Contact form and enquiry section
- Responsive navigation and footer

### Admin Dashboard (Planned)
- Admin login and authentication
- Dashboard overview
- Manage job vacancies
- View and manage job applications
- Manage customer enquiries
- Manage website content
- Monitor application and enquiry records

## 📄 Website Pages

| Page | Description |
|---|---|
| Home | Company introduction and featured services |
| About Us | Company profile, mission and vision |
| Services | IT and software development services |
| Products | Products and digital solutions |
| Portfolio | Completed projects and case studies |
| Industries | Industries served by the company |
| Careers | Available job opportunities |
| Job Application | Candidate application form |
| Contact Us | Contact details and enquiry form |
| Admin Dashboard | Website administration |

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript (ES6+)
- JSX
- React Router DOM
- HTML5
- CSS3
- Responsive Web Design

### Backend (Planned)
- Python
- Django
- Django REST Framework
- MySQL
- REST APIs

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Postman / Thunder Client

## 📁 Project Structure

```text
ZenGSSoftwareSolution/
│
├── public/
│   ├── favicon.ico
│   └── assets/
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── logo/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Products.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Industries.jsx
│   │   ├── Careers.jsx
│   │   ├── Contact.jsx
│   │   └── AdminDashboard.jsx
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── README.md
└── .gitignore
```

*The structure above is a suggested organization; adjust it to match the actual project.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AshutoshPal9161/ZenGSSoftwareSolution.git
```

### 2. Navigate to the Project

```bash
cd ZenGSSoftwareSolution
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:5173
```

## 📦 Main Dependencies

Install React Router DOM:

```bash
npm install react-router-dom
```

## 📱 Responsive Design

The website is intended to support:

- Desktop computers
- Laptops
- Tablets
- Android smartphones
- iPhones

## 🔮 Future Enhancements

- Django REST API integration
- MySQL database connectivity
- Secure admin authentication
- Dynamic job posting management
- Online job applications
- Resume upload functionality
- Email notifications
- Contact enquiry management
- SEO optimization
- Website deployment and domain configuration

## 🔐 Security

- Validate all user inputs.
- Use secure authentication for admin access.
- Protect private API endpoints.
- Store credentials in environment variables.
- Configure HTTPS for production.
- Validate uploaded resume files on the backend.

## 👨‍💻 Development

This project is being developed for Lala Infotech with a focus on modern UI/UX, responsive layouts, maintainable React components, and future backend integration.

## 📄 License

Copyright © 2026 ZenGSSoftwareSolution. All Rights Reserved.

This project is intended for Lala Infotech. Do not copy, redistribute, or use its branding and proprietary assets without permission.




# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
