<script setup>
const baseUrl = import.meta.env.BASE_URL
const handleCardMove = (event) => {
  const card = event.currentTarget

  if (!(card instanceof HTMLElement)) return

  const rect = card.getBoundingClientRect()

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  const centerX = rect.width / 2
  const centerY = rect.height / 2

  const rotateX =
    ((y - centerY) / centerY) * -3

  const rotateY =
    ((x - centerX) / centerX) * 3

  card.style.setProperty(
    '--mouse-x',
    `${x}px`
  )

  card.style.setProperty(
    '--mouse-y',
    `${y}px`
  )

  card.style.setProperty(
    '--rotate-x',
    `${rotateX}deg`
  )

  card.style.setProperty(
    '--rotate-y',
    `${rotateY}deg`
  )
}

const resetCard = (event) => {
  const card = event.currentTarget

  if (!(card instanceof HTMLElement)) return

  card.style.setProperty(
    '--rotate-x',
    '0deg'
  )

  card.style.setProperty(
    '--rotate-y',
    '0deg'
  )
}
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero__inner">
      <div class="hero__content">
        <span class="hero__eyebrow">
          SOFTWARE DEVELOPMENT · SYSTEMS
        </span>

        <h1 class="hero__title">
          I build practical
          <span>digital systems.</span>
        </h1>

        <p class="hero__description">
          Computer Science graduate building practical web applications
          and digital systems, with hands-on experience in frontend,
          backend, APIs, and project-based technology work.
        </p>

        <div class="hero__actions">
          <RouterLink
            :to="{ path: '/', hash: '#projects' }"
            class="hero__button hero__button--primary"
          >
            View My Work
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#contact' }"
            class="hero__button hero__button--secondary"
          >
            Let's Connect
          </RouterLink>
        </div>

        <div class="hero__meta">
          <a
            href="https://github.com/angelleift-hub"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/angel-leift-ra%C3%B1ola-940252426/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            :href="`${baseUrl}Angel_Leift_Ranola_CV_2026.pdf`"
            target="_blank"
            rel="noopener noreferrer"
          >
            View CV
          </a>
        </div>
      </div>

      <div class="hero__visual">
        <RouterLink
          to="/projects/up-biobanks"
          class="hero__card"
          aria-label="View UP Biobanks case study"
          @mousemove="handleCardMove"
          @mouseleave="resetCard"
        >
          <div class="hero__card-top">
            <span>Featured Project</span>
            <span>01 ↗</span>
          </div>

          <div class="hero__preview">
            <img
              src="/images/projects/up-biobanks/Live.png"
              alt="UP Biobanks public website preview"
            >
          </div>

          <div class="hero__card-footer">
            <span>Vue 3</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: clip;
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  padding: 90px 0;
  perspective: 1200px;
}

/* =========================
   AMBIENT BACKGROUND
========================= */

.hero::before {
  content: "";
  position: absolute;
  width: 520px;
  height: 520px;
  right: -180px;
  top: -120px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(91, 108, 255, 0.2),
    rgba(139, 92, 246, 0.08) 35%,
    transparent 68%
  );
  filter: blur(4px);
  pointer-events: none;

  animation:
    ambientGlow 8s ease-in-out infinite alternate;
}

@keyframes ambientGlow {
  0% {
    transform:
      translate3d(0, 0, 0)
      scale(1);
    opacity: 0.65;
  }

  50% {
    transform:
      translate3d(-20px, 18px, 0)
      scale(1.08);
    opacity: 1;
  }

  100% {
    transform:
      translate3d(12px, 32px, 0)
      scale(0.96);
    opacity: 0.75;
  }
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 72px;
}

.hero__content {
  max-width: 680px;
  min-width: 0;
}


/* =========================
   EYEBROW
========================= */

.hero__eyebrow {
  display: inline-flex;
  max-width: 100%;
  margin-bottom: 22px;
  padding: 8px 12px;
  border: 1px solid rgba(91, 108, 255, 0.18);
  border-radius: 8px;
  background: rgba(91, 108, 255, 0.08);
  color: #8fa0ff;
  font-size: var(--text-xs);
  font-weight: 700;
  line-height: var(--leading-heading);
  letter-spacing: 0.12em;
  white-space: normal;
}


/* =========================
   HERO TITLE
========================= */

.hero__title {
  max-width: 760px;
  font-size: var(--heading-xl);
  line-height: var(--leading-tight);
  letter-spacing: -0.045em;
}

.hero__title span {
  display: block;

  background: linear-gradient(
    90deg,
    #ffffff 0%,
    #ffffff 20%,
    var(--accent-blue) 48%,
    var(--accent-purple) 72%,
    #ffffff 100%
  );

  background-size: 220% auto;

  -webkit-background-clip: text;
  background-clip: text;

  color: transparent;

  animation:
    gradientShift 8s ease-in-out infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% center;
  }

  50% {
    background-position: 100% center;
  }

  100% {
    background-position: 0% center;
  }
}


/* =========================
   DESCRIPTION
========================= */

.hero__description {
  max-width: 600px;
  margin-top: 26px;
  color: var(--text-secondary);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}


/* =========================
   ACTIONS
========================= */

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.hero__button {
  position: relative;
  overflow: hidden;

  min-height: 48px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 0 22px;

  border-radius: 10px;

  font-size: var(--text-sm);
  font-weight: 700;

  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.hero__button:hover {
  transform: translateY(-3px);
}


/* PRIMARY BUTTON */

.hero__button--primary {
  background: linear-gradient(
    135deg,
    var(--accent-blue),
    var(--accent-purple)
  );

  color: white;

  box-shadow:
    0 10px 30px rgba(91, 108, 255, 0.14);
}

.hero__button--primary:hover {
  box-shadow:
    0 15px 40px rgba(91, 108, 255, 0.28);
}


/* BUTTON LIGHT SWEEP */

.hero__button--primary::before {
  content: "";

  position: absolute;
  top: -50%;
  left: -80%;

  width: 45%;
  height: 200%;

  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.28),
    transparent
  );

  transform: rotate(20deg);

  transition: left 0.6s ease;

  pointer-events: none;
}

.hero__button--primary:hover::before {
  left: 130%;
}


/* SECONDARY BUTTON */

.hero__button--secondary {
  border: 1px solid rgba(255, 255, 255, 0.22);

  background: rgba(255, 255, 255, 0.01);

  backdrop-filter: blur(10px);
}

.hero__button--secondary:hover {
  border-color: rgba(255, 255, 255, 0.5);

  background: rgba(255, 255, 255, 0.035);
}


/* =========================
   META LINKS
========================= */

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 34px;
}

.hero__meta a {
  position: relative;

  color: var(--text-secondary);

  font-size: var(--text-sm);

  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.hero__meta a:hover {
  color: var(--text-primary);
  transform: translateY(-2px);
}

.hero__meta a::after {
  content: "";

  position: absolute;
  left: 0;
  bottom: -5px;

  width: 100%;
  height: 1px;

  background: var(--accent-blue);

  transform: scaleX(0);
  transform-origin: right;

  transition:
    transform 0.25s ease;
}

.hero__meta a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}


/* =========================
   FEATURED PROJECT
========================= */

.hero__visual {
  min-width: 0;

  display: flex;
  justify-content: flex-end;

  perspective: 1200px;
}


/* =========================
   INTERACTIVE CARD
========================= */

.hero__card {
  --mouse-x: 50%;
  --mouse-y: 50%;

  --rotate-x: 0deg;
  --rotate-y: 0deg;

  position: relative;
  isolation: isolate;

  width: min(100%, 520px);

  display: block;

  padding: 18px;

  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 24px;

  background:
    linear-gradient(
      145deg,
      rgba(255, 255, 255, 0.075),
      rgba(255, 255, 255, 0.018)
    );

  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.35);

  backdrop-filter: blur(16px);

  transform-style: preserve-3d;

  transform:
    rotateX(var(--rotate-x))
    rotateY(var(--rotate-y))
    rotateZ(2deg);

  transition:
    transform 0.16s ease-out,
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  will-change: transform;
}


/* CURSOR FOLLOWING GLOW */

.hero__card::before {
  content: "";

  position: absolute;
  inset: 0;

  z-index: -1;

  border-radius: inherit;

  background:
    radial-gradient(
      320px circle at var(--mouse-x) var(--mouse-y),
      rgba(143, 160, 255, 0.17),
      rgba(139, 92, 246, 0.07) 35%,
      transparent 70%
    );

  opacity: 0;

  transition: opacity 0.3s ease;

  pointer-events: none;
}

.hero__card:hover::before {
  opacity: 1;
}


/* SUBTLE BORDER LIGHT */

.hero__card::after {
  content: "";

  position: absolute;
  inset: -1px;

  z-index: -2;

  border-radius: inherit;

  background:
    radial-gradient(
      280px circle at var(--mouse-x) var(--mouse-y),
      rgba(143, 160, 255, 0.32),
      transparent 65%
    );

  opacity: 0;

  transition: opacity 0.3s ease;

  pointer-events: none;
}

.hero__card:hover::after {
  opacity: 0.55;
}

.hero__card:hover {
  border-color: rgba(143, 160, 255, 0.25);

  box-shadow:
    0 38px 100px rgba(0, 0, 0, 0.44),
    0 0 60px rgba(91, 108, 255, 0.06);
}


/* =========================
   CARD CONTENT DEPTH
========================= */

.hero__card-top,
.hero__card-footer {
  position: relative;
  z-index: 2;

  display: flex;
  justify-content: space-between;

  gap: 12px;

  color: var(--text-secondary);

  font-size: var(--text-xs);

  transform: translateZ(18px);
}

.hero__preview {
  position: relative;

  z-index: 1;

  min-height: 310px;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;

  margin: 16px 0;
  padding: 22px;

  border-radius: 18px;

  background:
    linear-gradient(
      180deg,
      rgba(91, 108, 255, 0.08),
      rgba(139, 92, 246, 0.22)
    ),
    var(--bg-dark-soft);

  transform: translateZ(26px);

  transition:
    transform 0.3s ease;
}

.hero__preview img {
  width: 100%;
  height: auto;

  border-radius: 8px;

  transform: scale(1);

  transition:
    transform 0.45s cubic-bezier(
      0.2,
      0.8,
      0.2,
      1
    ),
    filter 0.45s ease;
}

.hero__card:hover .hero__preview img {
  transform: scale(1.035);

  filter:
    brightness(1.035)
    contrast(1.015);
}

.hero__card-footer {
  justify-content: flex-start;
  flex-wrap: wrap;
}

.hero__card-footer span {
  padding: 7px 10px;

  border-radius: 999px;

  background: rgba(255, 255, 255, 0.06);

  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.hero__card:hover .hero__card-footer span {
  background: rgba(255, 255, 255, 0.085);
}


/* =========================
   HERO ENTRANCE
========================= */

.hero__eyebrow,
.hero__description,
.hero__actions,
.hero__meta,
.hero__visual {
  opacity: 0;

  animation:
    heroReveal 0.75s
    cubic-bezier(0.22, 1, 0.36, 1)
    forwards;
}

.hero__eyebrow {
  animation-delay: 0.05s;
}

.hero__description {
  animation-delay: 0.34s;
}

.hero__visual {
  animation-delay: 0.28s;
}

.hero__actions {
  animation-delay: 0.43s;
}

.hero__meta {
  animation-delay: 0.52s;
}

@keyframes heroReveal {
  from {
    opacity: 0;

    transform:
      translate3d(0, 22px, 0);

    filter: blur(4px);
  }

  to {
    opacity: 1;

    transform:
      translate3d(0, 0, 0);

    filter: blur(0);
  }
}


/* =========================
   CINEMATIC TITLE REVEAL
========================= */

.hero__title {
  opacity: 0;

  clip-path:
    inset(0 0 100% 0);

  transform:
    translateY(30px);

  animation:
    titleReveal 1s
    cubic-bezier(0.22, 1, 0.36, 1)
    0.14s
    forwards;
}

@keyframes titleReveal {
  0% {
    opacity: 0;

    clip-path:
      inset(0 0 100% 0);

    transform:
      translateY(30px);
  }

  100% {
    opacity: 1;

    clip-path:
      inset(0 0 0% 0);

    transform:
      translateY(0);
  }
}


/* =========================
   FEATURED CARD ENTRANCE
========================= */

.hero__card {
  animation:
    heroCardReveal 1s
    cubic-bezier(0.22, 1, 0.36, 1)
    0.3s
    both;
}

@keyframes heroCardReveal {
  from {
    opacity: 0;

    transform:
      translate3d(35px, 30px, 0)
      scale(0.95)
      rotateZ(4deg);

    filter: blur(5px);
  }

  to {
    opacity: 1;

    transform:
      translate3d(0, 0, 0)
      scale(1)
      rotateZ(2deg);

    filter: blur(0);
  }
}


/* =========================
   DESKTOP FLOATING EFFECT
========================= */

@media (min-width: 951px) {

  .hero__visual {
    animation:
      heroReveal 0.75s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.28s
      forwards;
  }

  .hero__card:not(:hover) {
    animation:
      heroCardReveal 1s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.3s
      both,
      cardFloat 6s
      ease-in-out
      1.3s
      infinite;
  }

  @keyframes cardFloat {
    0%,
    100% {
      transform:
        translate3d(0, 0, 0)
        rotateZ(2deg);
    }

    50% {
      transform:
        translate3d(0, -7px, 0)
        rotateZ(1.4deg);
    }
  }
}


/* =========================
   TABLET
========================= */

@media (max-width: 950px) {

  .hero {
    min-height: auto;
    padding: 70px 0;
  }

  .hero__inner {
    grid-template-columns: 1fr;
    gap: 52px;
  }

  .hero__visual {
    justify-content: flex-start;
  }

  .hero__card {
    transform: none;

    animation-name:
      heroCardRevealMobile;
  }

  .hero__card:hover {
    transform:
      translateY(-3px);
  }

  .hero__preview,
  .hero__card-top,
  .hero__card-footer {
    transform: none;
  }

  @keyframes heroCardRevealMobile {
    from {
      opacity: 0;

      transform:
        translateY(20px)
        scale(0.98);
    }

    to {
      opacity: 1;

      transform:
        translateY(0)
        scale(1);
    }
  }
}


/* =========================
   MOBILE
========================= */

@media (max-width: 600px) {

  .hero {
    min-height: auto;

    padding:
      36px 0 52px;

    align-items: flex-start;
  }

  .hero::before {
    width: 280px;
    height: 280px;

    top: -100px;
    right: -150px;
  }

  .hero__inner {
    display: flex;
    flex-direction: column;
    align-items: stretch;

    gap: 36px;
  }

  .hero__content,
  .hero__visual {
    width: 100%;

    max-width:
      calc(100vw - 32px);

    min-width: 0;

    margin-inline: auto;
  }

  .hero__eyebrow {
    display: inline-flex;

    width: fit-content;
    max-width: 100%;

    margin-bottom: 18px;

    padding: 7px 10px;

    font-size: var(--text-xs);

    line-height:
      var(--leading-heading);

    letter-spacing: 0.06em;

    white-space: normal;

    overflow-wrap: anywhere;
  }

  .hero__title {
    width: 100%;
    max-width: none;

    font-size:
      var(--heading-xl);

    line-height:
      var(--leading-tight);

    letter-spacing: -0.035em;

    text-wrap: balance;
  }

  .hero__description {
    width: 100%;
    max-width: none;

    margin-top: 20px;

    font-size:
      var(--text-base);

    line-height:
      var(--leading-body);

    text-wrap: pretty;
  }

  .hero__actions {
    width: 100%;

    margin-top: 26px;

    display: grid;

    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 10px;
  }

  .hero__button {
    width: 100%;

    min-width: 0;
    min-height: 46px;

    padding: 0 12px;

    font-size:
      var(--text-sm);

    white-space: nowrap;
  }

  .hero__meta {
    display: flex;
    flex-wrap: wrap;

    gap: 18px;

    margin-top: 26px;

    padding-top: 20px;

    border-top:
      1px solid
      rgba(255, 255, 255, 0.08);
  }

  .hero__meta a {
    font-size:
      var(--text-sm);
  }

  .hero__visual {
    display: block;
  }

  .hero__card {
    width: 100%;
    max-width: none;
    min-width: 0;

    padding: 14px;

    border-radius: 18px;

    transform: none;

    box-shadow:
      0 20px 50px
      rgba(0, 0, 0, 0.28);
  }

  .hero__card:hover {
    transform: none;
  }

  .hero__card-top,
  .hero__card-footer {
    font-size:
      var(--text-xs);
  }

  .hero__preview {
    min-height: auto;

    margin: 14px 0;

    padding: 18px;

    border-radius: 14px;
  }

  .hero__preview img {
    width: 100%;

    border-radius: 6px;
  }

  .hero__card-footer {
    gap: 7px;
  }

  .hero__card-footer span {
    padding: 6px 9px;
  }
}


/* =========================
   SMALL MOBILE
========================= */

@media (max-width: 360px) {

  .hero__title {
    font-size: 35px;
  }

  .hero__eyebrow {
    font-size: 9px;
  }
}


/* =========================
   REDUCED MOTION
========================= */

@media (
  prefers-reduced-motion: reduce
) {

  .hero::before,
  .hero__eyebrow,
  .hero__title,
  .hero__description,
  .hero__actions,
  .hero__meta,
  .hero__visual,
  .hero__card,
  .hero__title span {
    opacity: 1;

    animation: none;

    transform: none;

    filter: none;
  }

  .hero__button,
  .hero__preview img,
  .hero__meta a {
    transition: none;
  }
}
</style>