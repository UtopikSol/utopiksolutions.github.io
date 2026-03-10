---
layout: default
lang: fr
title: Accueil
---

<!-- Hero Section -->
<section class="hero" aria-label="Héros">
  <div class="hero__container">
    <svg class="hero__background" viewBox="0 0 1000 600" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0A4CFF;stop-opacity:0.15" />
          <stop offset="100%" style="stop-color:#01C28B;stop-opacity:0.15" />
        </linearGradient>
      </defs>
      <circle cx="10%" cy="20%" r="3" fill="#0A4CFF" opacity="0.6"/>
      <circle cx="85%" cy="30%" r="2" fill="#01C28B" opacity="0.5"/>
      <circle cx="75%" cy="80%" r="3" fill="#FFB441" opacity="0.4"/>
      <circle cx="15%" cy="85%" r="2" fill="#0A4CFF" opacity="0.5"/>
      <circle cx="50%" cy="10%" r="2" fill="#01C28B" opacity="0.4"/>
    </svg>

    <div class="hero__content">
      <h1 class="hero__title">L'Avenir du Cloud, DevOps & Industrie Intelligente</h1>
      <p class="hero__subtitle">Architecture de classe entreprise, du cloud à l'edge. Moderne, évolutive, sécurisée. Construite pour demain, déployée aujourd'hui.</p>
      <div class="hero__ctas">
        <a href="#contact" class="btn btn--primary">Réserver un appel</a>
        <a href="#services" class="btn btn--secondary">Explorer les services</a>
      </div>
    </div>

  </div>
</section>

<!-- About Section -->
<section id="about" class="section about" aria-label="À Propos">
  <div class="container">
    <h2 class="section__title">À Propos</h2>
    <div class="about__content">
      <div class="about__text--fr">
        <p>UtopikSolutions est une société de conseil en technologie specialisée dans l'architecture cloud, DevOps, et les solutions d'industrie intelligente.</p>
        <p><strong>Nous ne migrons pas seulement vers le cloud-nous architecturons votre avenir numérique.</strong> Que vous modernisiez des systèmes existants, fasitez évoluer rapidement ou pionnnier l'innovation de l'industrie 4.0, UtopikSolutions apporte une expertise de pointe, des méthodologies éprouvées et une passion pour construire le futur.</p>
      </div>
    </div>
  </div>
</section>

<!-- Services Section -->
<section id="services" class="section services" aria-label="Services">
  <div class="container">
    <h2 class="section__title">Services</h2>
    <p class="section__subtitle">Solutions complètes pour votre transformation cloud.</p>
    <div class="services__grid">
      <article class="service-card">
        <div class="service-card__icon">☁️</div>
        <h3 class="service-card__title">Architecture Cloud</h3>
        <p class="service-card__description">Conception et mise en œuvre d'architectures cloud scalables et sécurisées.</p>
      </article>
      <article class="service-card">
        <div class="service-card__icon">🔧</div>
        <h3 class="service-card__title">DevOps & CI/CD</h3>
        <p class="service-card__description">Automatisation et optimisation du cycle de développement.</p>
      </article>
      <article class="service-card">
        <div class="service-card__icon">🏭</div>
        <h3 class="service-card__title">Industrie Intelligente</h3>
        <p class="service-card__description">Connexion et récupération de données pour la transformation industrielle.</p>
      </article>
    </div>
  </div>
</section>

<!-- Contact Section -->
<section id="contact" class="section contact" aria-label="Nous Contacter">
  <div class="container">
    <h2 class="section__title">Nous Contacter</h2>
    <p class="section__subtitle">Parlons de votre transformation numérique.</p>
    <div class="contact__grid">
      <!-- Email -->
      <div class="contact__card">
        <div class="contact__icon">✉️</div>
        <h3 class="contact__title">Email</h3>
        <p class="contact__text">
          <a href="mailto:info@utopiksolutions.com" class="contact__link">info@utopiksolutions.com</a>
        </p>
      </div>
      
      <!-- LinkedIn -->
      <div class="contact__card">
        <div class="contact__icon">💼</div>
        <h3 class="contact__title">LinkedIn</h3>
        <p class="contact__text">
          <a href="https://www.linkedin.com/company/utopiksolutions/" target="_blank" rel="noopener noreferrer" class="contact__link">Connectez-vous avec nous</a>
        </p>
      </div>
      
      <!-- GitHub -->
      <div class="contact__card">
        <div class="contact__icon">🚀</div>
        <h3 class="contact__title">GitHub</h3>
        <p class="contact__text">
          <a href="https://github.com/UtopikSol" target="_blank" rel="noopener noreferrer" class="contact__link">Consultez nos projets</a>
        </p>
      </div>
    </div>
  </div>
</section>
