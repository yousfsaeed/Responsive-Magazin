/* ===== CSS VARIABLES ===== */
:root {
  --ink: #0a0a0a;
  --paper: #f5f0e8;
  --cream: #faf7f2;
  --red: #c0392b;
  --gold: #b8860b;
  --muted: #8a8070;
  --border: #d4cfc5;
  --white: #ffffff;
}

/* ===== RESET ===== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--cream);
  color: var(--ink);
  overflow-x: hidden;
}

/* ===== HEADER ===== */
header {
  background: var(--ink);
  color: var(--paper);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 3px solid var(--red);
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 60px;
  max-width: 1400px;
  margin: 0 auto;
}

.logo {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: -1px;
  color: var(--paper);
  text-decoration: none;
}

.logo span { color: var(--red); }

nav {
  display: flex;
  gap: 2rem;
  list-style: none;
}

nav a {
  color: var(--paper);
  text-decoration: none;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.8;
  transition: opacity 0.2s, color 0.2s;
}

nav a:hover { opacity: 1; color: var(--red); }

.nav-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.btn-sub {
  background: var(--red);
  color: var(--white);
  border: none;
  padding: 0.5rem 1.2rem;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-sub:hover { background: #a93226; }

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  background: none;
  border: none;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--paper);
}

/* ===== CATEGORY BAR ===== */
.category-bar {
  background: var(--paper);
  border-bottom: 1px solid var(--border);
  padding: 0.6rem 2rem;
  display: flex;
  justify-content: center;
  gap: 2rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.category-bar::-webkit-scrollbar { display: none; }

.category-bar a {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s;
}

.category-bar a:hover,
.category-bar a.active { color: var(--red); }

/* ===== TAG ===== */
.tag {
  display: inline-block;
  background: var(--red);
  color: var(--white);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 0.3rem 0.7rem;
  margin-bottom: 0.5rem;
}

/* ===== HERO ===== */
.hero {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  max-width: 1400px;
  margin: 2rem auto;
  padding: 0 2rem;
  gap: 1.5rem;
  min-height: 520px;
  animation: fadeUp 0.6s ease both;
}

.hero-main {
  position: relative;
  overflow: hidden;
  background: var(--ink);
  cursor: pointer;
}

.hero-main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.7;
  transition: transform 0.6s, opacity 0.4s;
}

.hero-main:hover img {
  transform: scale(1.04);
  opacity: 0.6;
}

.hero-main-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2.5rem;
  background: linear-gradient(transparent, rgba(0,0,0,0.85));
  color: var(--white);
}

.hero-main-content h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.6rem, 3vw, 2.6rem);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.8rem;
}

.hero-main-content p {
  font-size: 0.9rem;
  opacity: 0.85;
  line-height: 1.6;
  max-width: 480px;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 1rem;
  font-size: 0.75rem;
  opacity: 0.7;
}

.hero-side {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  animation: fadeUp 0.6s 0.15s ease both;
}

/* ===== SIDE CARDS ===== */
.side-card {
  display: flex;
  gap: 1rem;
  background: var(--white);
  padding: 1rem;
  border-left: 3px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.side-card:hover {
  border-left-color: var(--red);
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.side-card img {
  width: 100px;
  height: 80px;
  object-fit: cover;
  flex-shrink: 0;
}

.side-card-content { flex: 1; }

.side-card-content h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  line-height: 1.3;
  margin: 0.3rem 0 0.4rem;
}

.side-card-content .meta {
  font-size: 0.7rem;
  color: var(--muted);
}

/* ===== SECTION DIVIDER ===== */
.section-divider {
  max-width: 1400px;
  margin: 0 auto 1.5rem;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.section-divider h2 {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 1px;
  white-space: nowrap;
}

.section-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

/* ===== ARTICLES GRID ===== */
.articles-grid {
  max-width: 1400px;
  margin: 0 auto 3rem;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  animation: fadeUp 0.6s 0.25s ease both;
}

.article-card {
  background: var(--white);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  overflow: hidden;
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.1);
}

.article-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  transition: transform 0.5s;
  display: block;
}

.article-card:hover img { transform: scale(1.06); }

.card-body { padding: 1.2rem; }

.card-body h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.05rem;
  line-height: 1.35;
  margin: 0.4rem 0 0.5rem;
}

.card-body p {
  font-size: 0.82rem;
  color: var(--muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  font-size: 0.7rem;
  color: var(--muted);
}

/* ===== FEATURE STRIP ===== */
.feature-strip {
  background: var(--ink);
  color: var(--paper);
  padding: 3rem 2rem;
  margin-bottom: 3rem;
}

.feature-strip-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  align-items: center;
}

.feature-strip h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  font-style: italic;
  line-height: 1.15;
}

.feature-strip h2 em {
  color: var(--red);
  font-style: normal;
}

.feature-articles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.feature-article h4 {
  font-family: 'Playfair Display', serif;
  font-size: 0.95rem;
  margin: 0.6rem 0 0.4rem;
  line-height: 1.4;
}

.feature-article p {
  font-size: 0.78rem;
  opacity: 0.6;
  line-height: 1.6;
}

.feature-article img {
  width: 100%;
  height: 130px;
  object-fit: cover;
  opacity: 0.8;
  transition: opacity 0.3s;
  display: block;
}

.feature-article:hover img { opacity: 1; }

/* ===== TWO COL LAYOUT ===== */
.two-col {
  max-width: 1400px;
  margin: 0 auto 3rem;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
}

/* ===== TRENDING ===== */
.trending-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.trend-item {
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 1.2rem;
  cursor: pointer;
}

.trend-num {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  font-weight: 900;
  color: var(--border);
  line-height: 1;
  min-width: 2rem;
  transition: color 0.2s;
}

.trend-item:hover .trend-num { color: var(--red); }

.trend-content h4 {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  line-height: 1.35;
  margin-bottom: 0.3rem;
}

.trend-content span {
  font-size: 0.72rem;
  color: var(--muted);
}

/* ===== SIDEBAR ===== */
.sidebar-widget {
  background: var(--white);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.sidebar-widget.dark {
  background: var(--ink);
  color: var(--paper);
}

.sidebar-widget p {
  font-size: 0.82rem;
  color: var(--muted);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.sidebar-widget.dark p {
  color: rgba(245, 240, 232, 0.6);
}

.sidebar-widget.dark h4 {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  margin: 0.5rem 0;
  line-height: 1.4;
}

.sidebar-widget img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  margin-bottom: 0.8rem;
  display: block;
}

.widget-title {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  font-weight: 700;
  border-bottom: 2px solid var(--red);
  padding-bottom: 0.6rem;
  margin-bottom: 1rem;
}

.newsletter-form input {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid var(--border);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  margin-bottom: 0.6rem;
  background: var(--cream);
}

.newsletter-form button {
  width: 100%;
  padding: 0.7rem;
  background: var(--red);
  color: var(--white);
  border: none;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s;
}

.newsletter-form button:hover { background: #a93226; }

.popular-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.popular-tags a {
  font-size: 0.7rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  border: 1px solid var(--border);
  padding: 0.3rem 0.7rem;
  transition: all 0.2s;
}

.popular-tags a:hover {
  background: var(--red);
  color: var(--white);
  border-color: var(--red);
}

/* ===== QUOTE BLOCK ===== */
.quote-block {
  max-width: 1400px;
  margin: 0 auto 3rem;
  padding: 0 2rem;
  text-align: center;
}

.quote-block blockquote {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-style: italic;
  color: var(--ink);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.5;
  position: relative;
  padding-left: 3rem;
  text-align: left;
}

.quote-block blockquote::before {
  content: '"';
  font-size: 6rem;
  color: var(--red);
  position: absolute;
  top: -1.5rem;
  left: 0;
  line-height: 1;
  font-family: 'Playfair Display', serif;
}

.quote-block cite {
  display: block;
  margin-top: 1rem;
  font-size: 0.8rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--muted);
  font-style: normal;
}

/* ===== FOOTER ===== */
footer {
  background: var(--ink);
  color: var(--paper);
  padding: 3rem 2rem 1.5rem;
}

.footer-inner {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 1.5rem;
}

.footer-brand p {
  font-size: 0.82rem;
  opacity: 0.5;
  line-height: 1.6;
  margin-top: 0.8rem;
}

.footer-col h5 {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  color: var(--red);
}

.footer-col a {
  display: block;
  color: var(--paper);
  text-decoration: none;
  font-size: 0.82rem;
  opacity: 0.6;
  margin-bottom: 0.5rem;
  transition: opacity 0.2s;
}

.footer-col a:hover { opacity: 1; }

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.72rem;
  opacity: 0.4;
}

/* ===== MOBILE MENU ===== */
.mobile-menu {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--ink);
  z-index: 200;
  padding: 2rem;
  flex-direction: column;
  gap: 1.5rem;
}

.mobile-menu.open { display: flex; }

.mobile-menu a {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: var(--paper);
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding-bottom: 1rem;
  transition: color 0.2s;
}

.mobile-menu a:hover { color: var(--red); }

.close-menu {
  align-self: flex-end;
  background: none;
  border: none;
  color: var(--paper);
  font-size: 2rem;
  cursor: pointer;
  margin-bottom: 1rem;
}

/* ===== ANIMATIONS ===== */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .articles-grid { grid-template-columns: repeat(2, 1fr); }
  .feature-articles { grid-template-columns: repeat(2, 1fr); }
  .footer-top { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 800px) {
  nav, .btn-sub { display: none; }
  .hamburger { display: flex; }

  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-main { height: 320px; }

  .two-col { grid-template-columns: 1fr; }
  .sidebar { display: none; }

  .feature-strip-inner { grid-template-columns: 1fr; gap: 1.5rem; }
  .feature-articles { grid-template-columns: 1fr; }

  .footer-top { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
}

@media (max-width: 560px) {
  .articles-grid { grid-template-columns: 1fr; }
  .top-bar { padding: 0 1rem; }
  .hero,
  .articles-grid,
  .two-col,
  .quote-block,
  .section-divider { padding: 0 1rem; }
}
