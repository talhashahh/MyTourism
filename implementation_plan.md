# 🌍 Tourism Portfolio & Business Website — Implementation Plan

## Overview

Aapke liye ek **premium tourism company website** banani hai jo aapki travel photography, videos, aur business ko showcase kare. Yeh website ek **interactive globe**, **media gallery**, **dashboard**, aur **contact section** ke saath hogi.

---

## 🏗️ Tech Stack (Full Decision)

### Frontend
- **HTML5 + CSS3 + Vanilla JavaScript** — Fast, lightweight, no framework dependency
- **Three.js** — Interactive 3D Globe jisme visited places mark honge
- **GSAP (GreenSock)** — Smooth animations & transitions
- **Google Fonts (Outfit + Playfair Display)** — Premium typography

### Backend (Media Upload & Storage)
- **Cloudinary** *(Free Tier)* — HD Images & Videos store karne ke liye (25GB free)
- **Cloudinary Upload Widget** — Directly website se images/videos upload kar sakte ho

### Database & Content
- **Firebase Firestore** *(Free Tier)* — Places data, trip info, contact messages store karne ke liye
- **Firebase Storage** — Backup media storage

### Deployment (Free)
- **Netlify** — Website deploy karne ke liye (completely free, custom domain support)
- **GitHub** — Code version control

---

## 📄 Website Structure & Pages

### 1. 🏠 Dashboard (Home)
- Aapki professional photo + naam + tagline
- Stats: Places visited, Countries, Years of travel
- Featured trips highlight
- Animated background with travel feel

### 2. 🌐 Interactive Globe Page
- 3D rotating Earth (Three.js)
- Har visited place par glowing marker/pin
- Click karo toh place ka naam + photo preview aaye
- Smooth zoom animations

### 3. 🖼️ Gallery — Images
- Masonry grid layout (Pinterest style)
- Filter by Country/Region
- Full-screen lightbox viewer
- HD image support

### 4. 🎬 Gallery — Videos
- Video gallery with thumbnail previews
- Full-screen video player
- HD video support (Cloudinary CDN)

### 5. 🗺️ Trips / Places Visited
- Cards with place name, date, description
- Map markers
- Each trip ka detail page

### 6. 💼 Services (Tourism Business)
- Aap kya offer karte ho (guided tours, photography tours, etc.)
- Package pricing cards
- Booking inquiry form

### 7. 📞 Contact Me
- Beautiful contact form
- WhatsApp / Instagram / Email links
- Inquiry submission (Firebase mein save hogi)

### 8. ℹ️ About Me
- Aapki story
- Travel philosophy
- Camera gear showcase (DSLR + Drone mention)

---

## 🎨 Design Theme

- **Dark luxury theme** — Deep navy + gold accents
- **Glassmorphism cards**
- **Parallax scrolling effects**
- **Smooth page transitions**
- **Mobile responsive** — Full mobile support

---

## 📁 Sidebar Navigation
```
🏠 Dashboard
🌐 Globe
🖼️ Photos
🎬 Videos  
🗺️ My Trips
💼 Services
ℹ️ About Me
📞 Contact
```

---

## 🆓 Free Hosting & Services Summary

| Service | Purpose | Free Limit |
|---------|---------|------------|
| **Netlify** | Website hosting | Unlimited |
| **Cloudinary** | HD Images & Videos | 25 GB storage |
| **Firebase** | Database + Auth | 1 GB storage, 10 GB/month transfer |
| **GitHub** | Code storage | Unlimited |

---

## 🗂️ Files to Create

### Core Files
- `index.html` — Main app shell with sidebar
- `styles/main.css` — Global design system
- `styles/components.css` — Component styles
- `js/app.js` — Main app logic & routing
- `js/globe.js` — Three.js globe implementation
- `js/gallery.js` — Image/video gallery logic
- `js/firebase.js` — Firebase configuration
- `js/cloudinary.js` — Media upload logic

### Pages (loaded dynamically)
- `pages/dashboard.html`
- `pages/globe.html`
- `pages/photos.html`
- `pages/videos.html`
- `pages/trips.html`
- `pages/services.html`
- `pages/about.html`
- `pages/contact.html`

---

## ✅ Verification Plan

1. Website locally browser mein open hogi
2. Globe 3D rotate karega aur markers dikhenge
3. Image/Video gallery properly load hogi
4. Contact form submit hogi
5. Mobile mein responsive hogi
6. Netlify pe deploy karke live URL milegi

---

## ❓ Open Questions

Aapko decide karna hai:
1. **Aapka naam kya hai?** (Website title/logo ke liye)
2. **Aap kaunse countries visit kar chuke ho?** (Globe markers ke liye — approximate bhi chalega)
3. **Company ka naam kya rakhna hai?** (Ya aapka personal naam use karein?)
4. **Social media links?** (Instagram, Facebook, WhatsApp number?)
5. **Koi specific color preference?** (Ya main apni choice se dark luxury theme lagaoun?)

