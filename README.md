# Government-High-School-Gangonahalli-Portal
GHS Gangonahalli Digital Learning Portal is a user-friendly platform that connects students, teachers, and parents by providing access to study materials, notices, faculty information, events, and school updates. It promotes digital learning, effective communication, and a modern educational environment for the entire school community.



<div align="center">

# 🏫 GHSS Gangonahalli Management Web Portal

**A Modern, Bilingual, and Dynamic Digital Campus for Government High School**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://html.com/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/Overview.en.html)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

[Features](#-key-features) • [Installation](#%EF%B8%8F-installation--setup) • [Architecture](#-project-structure) • [Admin Panel](#-how-the-admin-panel-works) • [Contributing](#-contributing)

</div>

---

## 📖 About The Project

Welcome to the **Government High School (GHSS) Gangonahalli Web Portal**! This project was built to empower the rural student community of Magadi Taluk, Bengaluru Rural. It bridges the digital divide by offering an intuitive, high-performance website that connects students, parents, and teachers.

The portal consists of a beautifully crafted **public-facing interface** and a secure, powerful **Admin Panel** powered by Supabase—allowing school administrators to seamlessly update notices, upload study materials, and manage the gallery without writing a single line of code!

---

## ✨ Key Features

### 🌍 **Bilingual Interface**
- Effortless toggle between **English** and **Kannada** across the entire website.
- Real-time translation of dynamic content fetched directly from the database.

### 🎨 **Stunning Aesthetics & Dark Mode**
- Built with a tailored CSS variable system matching the official Karnataka Govt colors.
- Sleek **Glassmorphism** navbar and custom micro-animations.
- Automatic or manual **Dark Mode** support designed to reduce eye strain.

### 📢 **Dynamic Updates & News**
- **Scrolling Ticker:** Live news alerts prominently displayed and seamlessly fetched from the server.
- **Notices Board:** Filterable, categorized, and date-stamped announcements.

### 👨‍🏫 **Digital Faculty Directory**
- Beautiful "ID-card" style profiles of all teaching staff.
- Displays comprehensive details including role, qualification, and subjects taught.

### 📚 **Study Material Repository**
- Downloadable class-wise PDFs (Textbooks, Previous Year Question Papers, Model Papers).
- Intuitive grid layout categorized by subjects and classes (8th, 9th, 10th).

### 🔒 **Secure Admin Dashboard**
- Password-protected interface securely hidden within the application.
- Full CRUD (Create, Read, Update, Delete) capability for all website sections.
- Direct drag-and-drop image & file uploading to **Supabase Storage buckets**.

---

## 🛠️ Installation & Setup

This project uses native web technologies and does not require complex build tools or Node package managers to run the frontend.

### 1. Running the Portal Locally
Simply serve the files using any lightweight web server:
- **VS Code:** Right-click `index.html` -> Select `Open with Live Server`
- **Python:** Run `python -m http.server 8000` in the directory
- **Node.js:** Run `npx serve .`

### 2. Setting up the Supabase Backend
To enable the Admin dashboard and dynamic features, you must configure a backend database:

1. Create a free account at [Supabase](https://supabase.com/).
2. Create a new Project.
3. Go to the **SQL Editor** in your Supabase dashboard.
4. Copy the contents of the `SUPABASE_SETUP.sql` file provided in this repository and run it. This will automatically generate all necessary tables and storage buckets.
5. In your project, open `script.js` and locate the Supabase Config section:
   ```javascript
   const SUPABASE_URL      = 'YOUR_SUPABASE_URL';
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
   ```
6. Paste your project's URL and Anon Key. Your portal is now fully dynamic!

---

## 📂 Project Structure

```text
SCHOOL-MANGEMENT-WEBPORTAL/
│
├── index.html           # Main entry point (Public Portal + Admin Panel markup)
├── styles.css           # Core styling, variables, dark mode, responsive layouts
├── script.js            # Frontend logic, translations, and Supabase integrations
├── SUPABASE_SETUP.sql   # Database schema for Supabase integration
│
├── /images/             # Static UI icons and default graphics
├── /faculty_imgs/       # Fallback faculty photos
├── /books/              # Static study materials
├── /question_papers/    # Static question papers
└── README.md            # Project documentation
```

---

## 💡 How the Admin Panel Works

1. Scroll to the absolute bottom of the page and click the small **Admin Login** button in the footer.
2. Log in using your registered Supabase authentication credentials.
3. Use the sidebar to navigate between:
   - **Ticker News:** Add scrolling banners.
   - **Notices:** Publish multi-language circulars.
   - **Faculty:** Update teacher profiles and ID photos.
   - **Gallery:** Upload event photos with captions.
   - **Study Materials:** Upload PDFs for students.

---

## 🤝 Contributing

We welcome community contributions to make this portal even better for the students of Gangonahalli!
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

<div align="center">
  <p>Built with ❤️ for the students of GHSS Gangonahalli.</p>
</div>

