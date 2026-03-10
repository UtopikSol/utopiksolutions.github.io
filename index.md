---
layout: default
lang: en
title: Home
---

<!-- Hero Section -->
<section class="hero" aria-label="Hero">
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
      <h1 class="hero__title">{% if page.lang == 'fr' %}L'Avenir du Cloud, DevOps & Industrie Intelligente{% else %}The Future of Cloud, DevOps & Smart Industry{% endif %}</h1>
      <p class="hero__subtitle">{% if page.lang == 'fr' %}Architecture de classe entreprise, du cloud à l'edge. Moderne, évolutive, sécurisée. Construite pour demain, déployée aujourd'hui.{% else %}Enterprise-grade architecture, from cloud to edge. Modern, scalable, secure. Built for tomorrow, deployed today.{% endif %}</p>
      <div class="hero__ctas">
        <a href="#contact" class="btn btn--primary">{% if page.lang == 'fr' %}Réserver un appel{% else %}Book a call{% endif %}</a>
        <a href="#services" class="btn btn--secondary">{% if page.lang == 'fr' %}Explorer les services{% else %}Explore services{% endif %}</a>
      </div>
    </div>

  </div>
</section>

<!-- About Section -->
<section id="about" class="section about" aria-label="About UtopikSolutions">
  <div class="container">
    <h2 class="section__title">{% if page.lang == 'fr' %}À Propos{% else %}About{% endif %}</h2>
    <div class="about__content">
      <div class="about__text--en">
        <p>{% if page.lang == 'fr' %}UtopikSolutions est une société de conseil en technologie specialisée dans l'architecture cloud, DevOps, et les solutions d'industrie intelligente.{% else %}UtopikSolutions is a technology consulting firm specializing in cloud architecture, DevOps, and smart-industry solutions.{% endif %}</p>
        <p><strong>{% if page.lang == 'fr' %}Nous ne migrons pas seulement vers le cloud, nous architecturons votre avenir numérique.{% else %}We don't just migrate to the cloud, we architect your digital future.{% endif %}</strong></p>
      </div>
    </div>
  </div>
</section>

<!-- Services Section -->
<section id="services" class="section services" aria-label="Services">
  <div class="container">
    <h2 class="section__title">{% if page.lang == 'fr' %}Services{% else %}Services{% endif %}</h2>
    <p class="section__subtitle">{% if page.lang == 'fr' %}Solutions complètes pour votre transformation cloud.{% else %}Comprehensive solutions for your cloud transformation.{% endif %}</p>
    <div class="services__grid">
      <article class="service-card">
        <div class="service-card__icon">☁️</div>
        <h3 class="service-card__title">{% if page.lang == 'fr' %}Architecture Cloud{% else %}Cloud Architecture{% endif %}</h3>
        <p class="service-card__description">{% if page.lang == 'fr' %}Conception et mise en œuvre d'architectures cloud scalables et sécurisées.{% else %}Design and implementation of scalable, secure cloud architectures.{% endif %}</p>
      </article>
      <article class="service-card">
        <div class="service-card__icon">🔧</div>
        <h3 class="service-card__title">{% if page.lang == 'fr' %}DevOps & CI/CD{% else %}DevOps & CI/CD{% endif %}</h3>
        <p class="service-card__description">{% if page.lang == 'fr' %}Automatisation et optimisation du cycle de développement.{% else %}Automation and optimization of the development lifecycle.{% endif %}</p>
      </article>
      <article class="service-card">
        <div class="service-card__icon">🏭</div>
        <h3 class="service-card__title">{% if page.lang == 'fr' %}Industrie Intelligente{% else %}Smart Industry & IoT{% endif %}</h3>
        <p class="service-card__description">{% if page.lang == 'fr' %}Connexion et récupération de données pour la transformation industrielle.{% else %}Connecting and capturing data for industrial transformation.{% endif %}</p>
      </article>
    </div>
  </div>
</section>

<!-- Contact Section -->
<section id="contact" class="section contact" aria-label="Get In Touch">
  <div class="container">
    <h2 class="section__title">{% if page.lang == 'fr' %}Nous Contacter{% else %}Contact Us{% endif %}</h2>
    <p class="section__subtitle">{% if page.lang == 'fr' %}Parlons de votre transformation numérique.{% else %}Let's discuss your digital transformation.{% endif %}</p>
    <div class="contact__grid">
      <!-- Email -->
      <div class="contact__card">
        <div class="contact__icon">✉️</div>
        <h3 class="contact__title">{% if page.lang == 'fr' %}Email{% else %}Email{% endif %}</h3>
        <p class="contact__text">
          <a href="mailto:info@utopiksolutions.com" class="contact__link">info@utopiksolutions.com</a>
        </p>
      </div>
      
      <!-- LinkedIn -->
      <div class="contact__card">
        <div class="contact__icon">💼</div>
        <h3 class="contact__title">LinkedIn</h3>
        <p class="contact__text">
          <a href="https://www.linkedin.com/company/utopiksolutions/" target="_blank" rel="noopener noreferrer" class="contact__link">{% if page.lang == 'fr' %}Connectez-vous avec nous{% else %}Connect with us{% endif %}</a>
        </p>
      </div>
      
      <!-- GitHub -->
      <div class="contact__card">
        <div class="contact__icon">🚀</div>
        <h3 class="contact__title">GitHub</h3>
        <p class="contact__text">
          <a href="https://github.com/UtopikSol" target="_blank" rel="noopener noreferrer" class="contact__link">{% if page.lang == 'fr' %}Consultez nos projets{% else %}Check our projects{% endif %}</a>
        </p>
      </div>
    </div>
  </div>
</section>
