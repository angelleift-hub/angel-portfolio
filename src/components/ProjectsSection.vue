<script setup>
import {
  onBeforeUnmount,
  onMounted,
  ref
} from 'vue'

const headerRef = ref(null)
const featuredRef = ref(null)
const translatorRef = ref(null)
const fastFoodRef = ref(null)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const elements = [
    headerRef.value,
    featuredRef.value,
    translatorRef.value,
    fastFoodRef.value
  ].filter(Boolean)

  if (reduceMotion) {
    elements.forEach((element) => {
      element.classList.add('is-visible')
    })

    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      })
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -60px 0px'
    }
  )

  elements.forEach((element) => {
    observer.observe(element)
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    id="projects"
    class="projects"
  >
    <div class="container">
      <div
        ref="headerRef"
        class="projects__header reveal"
      >
        <div>
          <span class="section-label">
            SELECTED WORK
          </span>

          <h2>
            Projects I've built
            <span>
              and continue to improve.
            </span>
          </h2>
        </div>

        <p>
          A selection of web development and machine learning projects
          focused on practical systems, research, and user-facing
          applications.
        </p>
      </div>

      <div class="projects__grid">
        <!-- FEATURED PROJECT -->
        <article
          ref="featuredRef"
          class="
            project-card
            project-card--featured
            reveal
            reveal--featured
          "
        >
          <div class="project-card__visual">
            <div class="project-card__image-wrap">
              <img
                src="/images/projects/up-biobanks/Live.png"
                alt="UP Biobanks Network public website"
                class="project-card__image"
              >

              <div class="project-card__image-label">
                <span>
                  PUBLIC WEBSITE
                </span>

                <strong>
                  UP Biobank Network
                </strong>
              </div>
            </div>
          </div>

          <div class="project-card__content">
            <div class="project-card__number">
              01 / FEATURED
            </div>

            <h3>
              UP Biobanks Website & Admin Dashboard
            </h3>

            <p class="project-card__description">
              A web platform for presenting biobank registry records,
              member institutions, activities, and other public-facing
              content, supported by an administrative dashboard for
              maintaining and publishing website data.
            </p>

            <div class="project-card__details">
              <div>
                <span>
                  WHAT I BUILT
                </span>

                <p>
                  Developed responsive public pages, administrative tools,
                  registry management, dynamic content pages, and content
                  publishing workflows.
                </p>
              </div>

              <div>
                <span>
                  DEVELOPMENT WORK
                </span>

                <p>
                  Migrated the frontend from static HTML/CSS to Vue 3 and
                  Vite, integrated it with an Express and MongoDB backend,
                  and used a develop/main Git workflow for deployment.
                </p>
              </div>

              <div>
                <span>
                  TECH
                </span>

                <div class="project-card__tags">
                  <span>Vue 3</span>
                  <span>Vite</span>
                  <span>JavaScript</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                  <span>REST API</span>
                </div>
              </div>
            </div>

            <div class="project-card__links">
              <a
                href="https://up-biobank-committee.upbiobanks.workers.dev/"
                class="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Project ↗
              </a>

              <RouterLink
                to="/projects/up-biobanks"
                class="
                  project-link
                  project-link--muted
                "
              >
                Case Study →
              </RouterLink>
            </div>
          </div>
        </article>

        <!-- TRANSLATOR -->
        <article
          ref="translatorRef"
          class="
            project-card
            reveal
            reveal--secondary
          "
        >
          <div class="project-card__number">
            02 / MACHINE LEARNING
          </div>

          <h3>
            English–Bikol Partido Browser Translator
          </h3>

          <p class="project-card__description">
            A bidirectional neural machine translation application built
            from a custom parallel corpus and deployed for fully
            client-side inference in the browser.
          </p>

          <div class="project-card__details">
            <div>
              <span>
                MY CONTRIBUTION
              </span>

              <p>
                Co-developed the corpus, trained and evaluated forward and
                reverse Marian models, exported quantized ONNX models, and
                integrated browser inference into a responsive Vue app.
              </p>
            </div>
          </div>

          <div class="project-card__tags">
            <span>Python</span>
            <span>Marian</span>
            <span>NLP</span>
            <span>ONNX</span>
            <span>Transformers.js</span>
            <span>Vue 3</span>
          </div>

          <div class="project-card__links">
            <a
              href="https://english-bikol-partido-vue.pages.dev/"
              class="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Project ↗
            </a>

            <RouterLink
              to="/projects/translator"
              class="
                project-link
                project-link--muted
              "
            >
              Case Study →
            </RouterLink>
          </div>

          <div class="project-card__status">
            <span></span>
            Working deployment · Continued model improvement planned
          </div>
        </article>

        <!-- FAST FOOD PLATFORM -->
        <article
          ref="fastFoodRef"
          class="
            project-card
            reveal
            reveal--tertiary
          "
        >
          <div class="project-card__number">
            03 / WEB DEVELOPMENT
          </div>

          <h3>
            Web-Based Fast Food Snack Platform
          </h3>

          <p class="project-card__description">
            A responsive academic web application focused on clear
            navigation and intuitive user interaction for a fast-food
            snack platform.
          </p>

          <div class="project-card__details">
            <div>
              <span>
                FOCUS
              </span>

              <p>
                Built the user interface and responsive experience using
                core web technologies, with emphasis on usability and
                straightforward navigation.
              </p>
            </div>
          </div>

          <div class="project-card__tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Responsive Design</span>
          </div>

          <div class="project-card__status">
            <span></span>
            Rebuild planned for portfolio demo
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  position: relative;
  overflow: clip;
  padding: 120px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.projects::before {
  content: "";
  position: absolute;
  width: 480px;
  height: 480px;
  left: -300px;
  top: 20%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(91, 108, 255, 0.09),
    transparent 68%
  );
  pointer-events: none;
}

.projects__header {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: end;
  gap: 60px;
  margin-bottom: 64px;
}

.section-label {
  display: block;
  margin-bottom: 18px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.projects__header h2 {
  max-width: 700px;
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.projects__header h2 span {
  display: block;
  color: var(--text-secondary);
}

.projects__header > p {
  max-width: 440px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.projects__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}


/* =========================
   PROJECT CARDS
========================= */

.project-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  padding: 32px;

  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;

  background: rgba(255, 255, 255, 0.025);

  backdrop-filter: blur(12px);

  transition:
    transform 0.3s cubic-bezier(
      0.22,
      1,
      0.36,
      1
    ),
    border-color 0.3s ease,
    background 0.3s ease,
    box-shadow 0.3s ease;
}

.project-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;

  background: radial-gradient(
    circle at 50% 0%,
    rgba(91, 108, 255, 0.08),
    transparent 55%
  );

  opacity: 0;

  transition:
    opacity 0.35s ease;

  pointer-events: none;
}

.project-card:hover {
  transform: translateY(-6px);

  border-color:
    rgba(143, 160, 255, 0.24);

  background:
    rgba(255, 255, 255, 0.032);

  box-shadow:
    0 26px 70px
    rgba(0, 0, 0, 0.24);
}

.project-card:hover::before {
  opacity: 1;
}


/* =========================
   FEATURED PROJECT
========================= */

.project-card--featured {
  grid-column: 1 / -1;

  display: grid;
  grid-template-columns: 1fr 1fr;

  gap: 48px;

  padding: 20px;
}

.project-card__visual {
  min-height: 430px;
}

.project-card__image-wrap {
  position: relative;

  width: 100%;
  height: 100%;

  overflow: hidden;

  border-radius: 15px;

  background:
    var(--bg-dark-soft);
}

.project-card__image-wrap::before {
  content: "";

  position: absolute;

  z-index: 3;

  top: -80%;
  left: -65%;

  width: 35%;
  height: 260%;

  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );

  transform:
    rotate(20deg);

  transition:
    left 0.75s ease;

  pointer-events: none;
}

.project-card--featured:hover
.project-card__image-wrap::before {
  left: 145%;
}

.project-card__image {
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center;

  transform: scale(1);

  transition:
    transform 0.65s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    filter 0.5s ease;
}

.project-card--featured:hover
.project-card__image {
  transform:
    scale(1.035);

  filter:
    brightness(1.045)
    contrast(1.015);
}

.project-card__image-wrap::after {
  content: "";

  position: absolute;
  inset: 0;

  background: linear-gradient(
    180deg,
    transparent 50%,
    rgba(7, 11, 20, 0.9) 100%
  );

  pointer-events: none;
}

.project-card__image-label {
  position: absolute;

  z-index: 4;

  left: 24px;
  bottom: 22px;

  display: grid;

  gap: 5px;

  transition:
    transform 0.3s ease;
}

.project-card--featured:hover
.project-card__image-label {
  transform:
    translateY(-3px);
}

.project-card__image-label span {
  color: #9ba8ff;

  font-size: var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.14em;
}

.project-card__image-label strong {
  color: var(--text-primary);

  font-size:
    var(--text-base);
}


/* =========================
   FEATURED CONTENT
========================= */

.project-card__content {
  display: flex;
  flex-direction: column;
  justify-content: center;

  padding:
    30px 30px 30px 0;
}

.project-card__number {
  margin-bottom: 18px;

  color: var(--accent-blue);

  font-size: var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.12em;
}

.project-card h3 {
  margin-bottom: 18px;

  font-size:
    var(--heading-sm);

  line-height:
    var(--leading-heading);

  letter-spacing: -0.03em;
}

.project-card--featured h3 {
  font-size:
    var(--heading-md);
}

.project-card__description {
  color: var(--text-secondary);

  font-size:
    var(--text-base);

  line-height:
    var(--leading-body);
}

.project-card__details {
  display: grid;

  gap: 24px;

  margin-top: 28px;
}

.project-card__details > div > span {
  display: block;

  margin-bottom: 8px;

  color: var(--text-secondary);

  font-size: var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.12em;
}

.project-card__details p {
  color: var(--text-secondary);

  font-size: var(--text-sm);

  line-height:
    var(--leading-body);
}


/* =========================
   TAGS
========================= */

.project-card__tags {
  display: flex;
  flex-wrap: wrap;

  gap: 8px;
}

.project-card >
.project-card__tags {
  margin-top: 24px;
}

.project-card__tags span {
  padding: 7px 10px;

  border:
    1px solid
    rgba(255, 255, 255, 0.09);

  border-radius: 999px;

  background:
    rgba(255, 255, 255, 0.04);

  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.project-card__tags span:hover {
  color: var(--text-primary);

  border-color:
    rgba(143, 160, 255, 0.24);

  background:
    rgba(91, 108, 255, 0.08);

  transform:
    translateY(-2px);
}


/* =========================
   LINKS
========================= */

.project-card__links {
  display: flex;

  gap: 22px;

  margin-top: 34px;
}

.project-link {
  position: relative;

  font-size:
    var(--text-sm);

  font-weight: 700;

  transition:
    color 0.2s ease;
}

.project-link::after {
  content: "";

  position: absolute;

  left: 0;
  bottom: -5px;

  width: 100%;
  height: 1px;

  background:
    var(--accent-blue);

  transform:
    scaleX(0);

  transform-origin:
    right;

  transition:
    transform 0.25s ease;
}

.project-link:hover::after {
  transform:
    scaleX(1);

  transform-origin:
    left;
}

.project-link--muted {
  color:
    var(--text-secondary);
}

.project-link--muted:hover {
  color:
    var(--text-primary);
}


/* =========================
   STATUS
========================= */

.project-card__status {
  display: flex;
  align-items: center;

  gap: 8px;

  margin-top: 28px;

  color:
    var(--text-secondary);

  font-size:
    var(--text-sm);
}

.project-card__status span {
  width: 7px;
  height: 7px;

  border-radius: 50%;

  background:
    var(--accent-blue);

  box-shadow:
    0 0 12px
    rgba(91, 108, 255, 0.42);

  animation:
    statusPulse 2.6s
    ease-in-out
    infinite;
}

@keyframes statusPulse {
  0%,
  100% {
    opacity: 0.7;

    box-shadow:
      0 0 6px
      rgba(91, 108, 255, 0.25);
  }

  50% {
    opacity: 1;

    box-shadow:
      0 0 14px
      rgba(91, 108, 255, 0.55);
  }
}


/* =========================
   SCROLL REVEAL
========================= */

.reveal {
  opacity: 0;

  transform:
    translate3d(
      0,
      34px,
      0
    );

  filter: blur(5px);

  transition:
    opacity 0.8s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    transform 0.8s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    filter 0.8s ease;
}

.reveal.is-visible {
  opacity: 1;

  transform:
    translate3d(
      0,
      0,
      0
    );

  filter: blur(0);
}

.reveal--featured {
  transform:
    translate3d(
      0,
      45px,
      0
    )
    scale(0.985);

  transition-duration:
    0.95s;
}

.reveal--featured.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    )
    scale(1);
}

.reveal--secondary {
  transition-delay:
    0.08s;
}

.reveal--tertiary {
  transition-delay:
    0.18s;
}


/* =========================
   TABLET
========================= */

@media (max-width: 900px) {
  .projects {
    padding: 90px 0;
  }

  .projects__header,
  .project-card--featured {
    grid-template-columns: 1fr;
  }

  .projects__header {
    gap: 24px;
  }

  .project-card__content {
    padding: 20px;
  }

  .projects__grid {
    grid-template-columns: 1fr;
  }
}


/* =========================
   MOBILE
========================= */

@media (max-width: 600px) {
  .projects {
    padding:
      56px 0 64px;
  }

  .projects::before {
    display: none;
  }

  .projects__header {
    gap: 18px;

    margin-bottom: 36px;
  }

  .section-label {
    margin-bottom: 12px;

    letter-spacing:
      0.1em;
  }

  .projects__header h2 {
    max-width: 320px;

    letter-spacing:
      -0.035em;
  }

  .projects__header > p {
    max-width: 330px;
  }

  .projects__grid {
    gap: 14px;
  }

  .project-card {
    padding: 20px;

    border-radius: 16px;
  }

  .project-card:hover {
    transform: none;
  }

  .project-card--featured {
    gap: 0;

    padding: 10px;
  }

  .project-card__visual {
    min-height: 0;
  }

  .project-card__image-wrap {
    position: relative;

    width: 100%;
    height: auto;

    overflow: hidden;

    padding: 16px;

    border-radius: 15px;

    background:
      var(--bg-dark-soft);
  }

  .project-card__image {
    width: 100%;
    height: auto;

    object-fit: contain;
    object-position: center;

    border-radius: 10px;
  }

  .project-card__image-label {
    left: 16px;
    bottom: 14px;

    gap: 3px;
  }

  .project-card__content {
    padding:
      24px 10px 16px;
  }

  .project-card__number {
    margin-bottom: 12px;
  }

  .project-card h3 {
    margin-bottom: 14px;
  }

  .project-card__details {
    gap: 18px;

    margin-top: 22px;
  }

  .project-card__details >
  div > span {
    margin-bottom: 6px;
  }

  .project-card__tags {
    gap: 6px;
  }

  .project-card >
  .project-card__tags {
    margin-top: 20px;
  }

  .project-card__tags span {
    padding: 6px 8px;
  }

  .project-card__links {
    display: grid;

    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 8px;

    margin-top: 26px;
  }

  .project-link {
    min-height: 42px;

    display: inline-flex;

    align-items: center;
    justify-content: center;

    padding: 0 10px;

    border:
      1px solid
      rgba(255, 255, 255, 0.12);

    border-radius: 9px;

    text-align: center;
  }

  .project-link::after {
    display: none;
  }

  .project-link:first-child {
    background:
      rgba(91, 108, 255, 0.1);

    border-color:
      rgba(91, 108, 255, 0.24);
  }

  .project-card__status {
    margin-top: 20px;
  }

  .project-card__status span {
    width: 6px;
    height: 6px;
  }

  .reveal {
    transform:
      translateY(24px);

    filter: none;
  }

  .reveal--featured {
    transform:
      translateY(26px);
  }

  .reveal.is-visible,
  .reveal--featured.is-visible {
    transform:
      translateY(0);
  }
}


/* =========================
   REDUCED MOTION
========================= */

@media (
  prefers-reduced-motion: reduce
) {
  .reveal,
  .reveal--featured {
    opacity: 1;

    transform: none;

    filter: none;

    transition: none;
  }

  .project-card,
  .project-card__image,
  .project-card__image-label,
  .project-card__tags span,
  .project-link,
  .project-card__status span {
    animation: none;

    transition: none;
  }
}
</style>
