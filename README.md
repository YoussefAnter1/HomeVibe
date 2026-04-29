<div align="center">

# 🛋️ HomeVibe

### أثاث يعكس شخصيتك ويُلهم مساحتك

A premium Arabic-first furniture e-commerce landing page with a modern, elegant design — built with pure HTML, CSS & JavaScript.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

<br/>

<img src="https://img.shields.io/badge/direction-RTL-6B8F71?style=flat-square" alt="RTL Support"/>
<img src="https://img.shields.io/badge/responsive-100%25-4A6B50?style=flat-square" alt="Fully Responsive"/>
<img src="https://img.shields.io/badge/framework-none-E07A5F?style=flat-square" alt="No Framework"/>

</div>

---

## ✨ Overview

**HomeVibe** is a sleek, fully responsive furniture store landing page designed for the Egyptian market. It features a warm beige-and-green color palette, smooth animations, and a complete shopping experience — all without any frameworks or dependencies.

> 🇪🇬 Built with full **RTL (Right-to-Left)** support and Arabic typography using **Cairo** + **Playfair Display** from Google Fonts.

---

## 🎨 Design Highlights

| Feature | Details |
|---|---|
| 🎨 **Color Palette** | Earthy beige `#F5EFE6`, natural green `#6B8F71`, warm gray `#3D3D3D` |
| 🔤 **Typography** | Playfair Display (headings) + Cairo (body) — elegant Arabic rendering |
| 🌊 **Animations** | Fade-in on scroll, floating hero card, smooth hover transitions |
| 📱 **Responsive** | Fully adaptive from desktop to mobile with a hamburger menu |
| 🪟 **Glassmorphism** | Frosted-glass navbar with `backdrop-filter: blur(12px)` |

---

## 🚀 Features

### 🛍️ Shopping Experience
- **Product Catalog** — 8 curated furniture items across 5 categories
- **Category Filtering** — Instant tab-based filtering (Bedrooms, Living, Kitchen, Chairs, Outdoor)
- **Product Modal** — Detailed view with specs, color swatches, and quantity selector
- **Shopping Cart** — Slide-out sidebar cart with real-time total calculation
- **Checkout Flow** — Auto-fills order summary into the contact form

### 📱 Communication
- **WhatsApp Integration** — One-click order via WhatsApp with pre-formatted message
- **Email Fallback** — `mailto:` integration as an alternative contact method
- **Payment Options** — Bank transfer or Cash on Delivery selection

### 🎯 UI/UX
- **Scroll-triggered Animations** — Elements fade in using `IntersectionObserver`
- **Toast Notifications** — Elegant slide-up confirmations on cart actions
- **Sticky Navbar** — Dynamic shadow on scroll for depth
- **Mobile Navigation** — Responsive hamburger menu with overlay

---

## 📂 Project Structure

```
HomeVibe/
├── index.html     # Semantic HTML5 structure with all sections
├── style.css      # 610 lines of hand-crafted CSS with CSS variables
├── script.js      # Vanilla JS — product rendering, cart logic, contact
└── README.md      # You are here!
```

---

## 🏗️ Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Full-viewport intro with CTA buttons, floating product card & stats badge |
| 2 | **Categories** | 5 interactive category cards with hover effects |
| 3 | **Products** | Filterable product grid with badges, pricing & quick-add |
| 4 | **Why Us** | 4 feature highlights (Fast delivery, Quality, Secure payment, Free returns) |
| 5 | **About** | Brand story with experience chip and achievement list |
| 6 | **Contact** | Dual-column form + business info cards with map placeholder |
| 7 | **Footer** | Brand info, navigation links, and social media icons |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup with proper heading hierarchy
- **CSS3** — Custom properties, CSS Grid, Flexbox, animations, media queries
- **JavaScript (ES6+)** — Template literals, array methods, IntersectionObserver API
- **Google Fonts** — [Cairo](https://fonts.google.com/specimen/Cairo) & [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)
- **Zero dependencies** — No npm, no build tools, no frameworks

---

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/homevibe.git
   cd homevibe
   ```

2. **Open in browser**
   ```bash
   # Simply open the HTML file — no build step required!
   open index.html
   ```

   Or use a local server for the best experience:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve .

   # Using VS Code
   # Install "Live Server" extension → Right-click index.html → "Open with Live Server"
   ```

3. **Visit** `http://localhost:8000` and explore! 🎉

---

## 🎨 Color System

```css
:root {
  --beige:       #F5EFE6;   /* Primary background    */
  --beige-dark:  #EAE0D0;   /* Subtle borders        */
  --beige-mid:   #D9CCBB;   /* Muted elements        */
  --green:       #6B8F71;   /* Accent / brand        */
  --green-light: #A8C5A0;   /* Highlights            */
  --green-dark:  #4A6B50;   /* CTAs / headings       */
  --gray:        #8A8A8A;   /* Secondary text        */
  --gray-dark:   #3D3D3D;   /* Primary text          */
  --white:       #FDFAF6;   /* Page background       */
}
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `> 900px` | Full desktop layout — side-by-side grids, visible nav links |
| `≤ 900px` | Tablet — stacked layouts, hamburger menu, single-column about & contact |
| `≤ 600px` | Mobile — compact padding, hidden hero visual, full-width toast |

---

## 🤝 Customization

| What to change | Where |
|---|---|
| Products & prices | `script.js` → `products` array (line 2) |
| Brand colors | `style.css` → `:root` CSS variables (line 1) |
| WhatsApp number | `script.js` → `sendWhatsApp()` function (line 191) |
| Email address | `script.js` → `sendEmail()` function (line 196) |
| Business info | `index.html` → `#contact` section |
| Social links | `index.html` → `footer .social-links` |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**صُنع بـ ❤️ في مصر**

Made with ❤️ in Egypt

<br/>

<sub>© 2026 HomeVibe. All rights reserved.</sub>

</div>
