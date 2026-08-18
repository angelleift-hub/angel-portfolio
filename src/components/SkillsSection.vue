<script setup>
import {
  onBeforeUnmount,
  onMounted,
  ref
} from 'vue'

const headerRef = ref(null)
const cardOneRef = ref(null)
const cardTwoRef = ref(null)
const cardThreeRef = ref(null)
const cardFourRef = ref(null)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const elements = [
    headerRef.value,
    cardOneRef.value,
    cardTwoRef.value,
    cardThreeRef.value,
    cardFourRef.value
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
  <section id="skills" class="skills">
    <div class="container">
      <div
        ref="headerRef"
        class="skills__header reveal"
      >
        <span class="section-label">
          SKILLS & TOOLS
        </span>

        <h2>
          Technologies I use
          <span>
            to build and learn.
          </span>
        </h2>

        <p>
          My current stack focuses on modern web development, with
          additional experience in machine learning and natural language
          processing.
        </p>
      </div>

      <div class="skills__grid">
        <article
          ref="cardOneRef"
          class="skill-card reveal reveal--one"
        >
          <span class="skill-card__number">
            01
          </span>

          <h3>
            Frontend Development
          </h3>

          <p>
            Building responsive interfaces and component-based web
            applications with a focus on usability and maintainability.
          </p>

          <div class="skill-card__tags">
            <span>Vue 3</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Vite</span>
          </div>
        </article>

        <article
          ref="cardTwoRef"
          class="skill-card reveal reveal--two"
        >
          <span class="skill-card__number">
            02
          </span>

          <h3>
            Backend & APIs
          </h3>

          <p>
            Working with APIs, authentication, application data, and
            administrative workflows while continuing to strengthen my
            backend foundations.
          </p>

          <div class="skill-card__tags">
            <span>REST API</span>
            <span>Node.js</span>
            <span>Authentication</span>
            <span>CRUD</span>
          </div>
        </article>

        <article
          ref="cardThreeRef"
          class="skill-card reveal reveal--three"
        >
          <span class="skill-card__number">
            03
          </span>

          <h3>
            Machine Learning
          </h3>

          <p>
            Experience in natural language processing and neural machine
            translation through academic research and project development.
          </p>

          <div class="skill-card__tags">
            <span>Python</span>
            <span>RNN</span>
            <span>NLP</span>
            <span>Machine Learning</span>
          </div>
        </article>

        <article
          ref="cardFourRef"
          class="skill-card reveal reveal--four"
        >
          <span class="skill-card__number">
            04
          </span>

          <h3>
            Development Workflow
          </h3>

          <p>
            Using version control, deployment tools, and structured
            development workflows to build and maintain projects.
          </p>

          <div class="skill-card__tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>Netlify</span>
            <span>VS Code</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  position: relative;
  overflow: clip;
  padding: 120px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.skills::before {
  content: "";
  position: absolute;
  width: 460px;
  height: 460px;
  right: -260px;
  top: 20%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(91, 108, 255, 0.08),
    transparent 70%
  );
  pointer-events: none;
}

.skills__header {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin-bottom: 56px;
}

.section-label {
  display: block;
  margin-bottom: 18px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.skills__header h2 {
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.skills__header h2 span {
  display: block;
  color: var(--text-secondary);
}

.skills__header p {
  max-width: 620px;
  margin-top: 20px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}


/* =========================
   SKILLS GRID
========================= */

.skills__grid {
  position: relative;
  z-index: 1;

  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 18px;
}


/* =========================
   SKILL CARD
========================= */

.skill-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  min-height: 280px;

  display: flex;
  flex-direction: column;

  padding: 30px;

  border:
    1px solid
    rgba(255, 255, 255, 0.09);

  border-radius: 18px;

  background:
    rgba(255, 255, 255, 0.025);

  backdrop-filter: blur(12px);

  transition:
    transform 0.35s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    border-color 0.3s ease,
    background 0.3s ease,
    box-shadow 0.3s ease;
}

.skill-card::before {
  content: "";

  position: absolute;

  inset: 0;

  z-index: -1;

  background: radial-gradient(
    circle at 20% 0%,
    rgba(91, 108, 255, 0.1),
    transparent 58%
  );

  opacity: 0;

  transition:
    opacity 0.35s ease;

  pointer-events: none;
}

.skill-card::after {
  content: "";

  position: absolute;

  top: 0;
  left: 0;

  width: 100%;
  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    rgba(143, 160, 255, 0.45),
    transparent
  );

  opacity: 0;

  transform: scaleX(0.4);

  transition:
    opacity 0.3s ease,
    transform 0.3s ease;

  pointer-events: none;
}

.skill-card:hover {
  transform:
    translateY(-6px);

  border-color:
    rgba(143, 160, 255, 0.22);

  background:
    rgba(255, 255, 255, 0.032);

  box-shadow:
    0 24px 60px
    rgba(0, 0, 0, 0.2);
}

.skill-card:hover::before {
  opacity: 1;
}

.skill-card:hover::after {
  opacity: 1;
  transform: scaleX(1);
}


/* =========================
   CARD CONTENT
========================= */

.skill-card__number {
  display: block;

  margin-bottom: 32px;

  color: var(--accent-blue);

  font-size: var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.12em;

  transition:
    transform 0.25s ease,
    color 0.25s ease;
}

.skill-card:hover
.skill-card__number {
  transform:
    translateX(3px);

  color: #a6b0ff;
}

.skill-card h3 {
  margin-bottom: 14px;

  font-size:
    var(--heading-sm);

  line-height:
    var(--leading-heading);

  letter-spacing: -0.02em;

  transition:
    transform 0.25s ease;
}

.skill-card:hover h3 {
  transform:
    translateY(-2px);
}

.skill-card p {
  color:
    var(--text-secondary);

  font-size:
    var(--text-base);

  line-height:
    var(--leading-body);
}


/* =========================
   TAGS
========================= */

.skill-card__tags {
  display: flex;
  flex-wrap: wrap;

  gap: 8px;

  margin-top: auto;

  padding-top: 26px;
}

.skill-card__tags span {
  padding: 7px 10px;

  border:
    1px solid
    rgba(255, 255, 255, 0.08);

  border-radius: 999px;

  background:
    rgba(255, 255, 255, 0.04);

  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  transition:
    transform 0.22s ease,
    color 0.22s ease,
    border-color 0.22s ease,
    background 0.22s ease;
}

.skill-card__tags span:hover {
  transform:
    translateY(-2px);

  color:
    var(--text-primary);

  border-color:
    rgba(143, 160, 255, 0.24);

  background:
    rgba(91, 108, 255, 0.08);
}


/* =========================
   SCROLL REVEAL
========================= */

.reveal {
  opacity: 0;

  transform:
    translate3d(
      0,
      32px,
      0
    );

  filter:
    blur(5px);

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


/* HEADER */

.skills__header.reveal {
  transform:
    translate3d(
      -24px,
      24px,
      0
    );
}

.skills__header.reveal.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* CARD STAGGER */

.reveal--one {
  transform:
    translate3d(
      -24px,
      32px,
      0
    );
}

.reveal--two {
  transform:
    translate3d(
      24px,
      32px,
      0
    );

  transition-delay:
    0.08s;
}

.reveal--three {
  transform:
    translate3d(
      -24px,
      32px,
      0
    );

  transition-delay:
    0.14s;
}

.reveal--four {
  transform:
    translate3d(
      24px,
      32px,
      0
    );

  transition-delay:
    0.22s;
}

.reveal--one.is-visible,
.reveal--two.is-visible,
.reveal--three.is-visible,
.reveal--four.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* =========================
   TABLET
========================= */

@media (max-width: 800px) {
  .skills {
    padding: 90px 0;
  }

  .skills__grid {
    grid-template-columns: 1fr;
  }

  .reveal--one,
  .reveal--two,
  .reveal--three,
  .reveal--four {
    transform:
      translate3d(
        0,
        28px,
        0
      );
  }

  .reveal--one.is-visible,
  .reveal--two.is-visible,
  .reveal--three.is-visible,
  .reveal--four.is-visible {
    transform:
      translate3d(
        0,
        0,
        0
      );
  }
}


/* =========================
   MOBILE
========================= */

@media (max-width: 600px) {
  .skills {
    padding:
      56px 0 64px;
  }

  .skills::before {
    display: none;
  }

  .skills__header {
    margin-bottom: 36px;
  }

  .section-label {
    margin-bottom: 12px;
    letter-spacing: 0.1em;
  }

  .skills__header h2 {
    max-width: 320px;
    letter-spacing: -0.035em;
  }

  .skills__header p {
    max-width: 330px;
    margin-top: 18px;
  }

  .skills__grid {
    gap: 12px;
  }

  .skill-card {
    min-height: auto;
    padding: 22px;
    border-radius: 16px;
  }

  .skill-card:hover {
    transform: none;
  }

  .skill-card__number {
    margin-bottom: 22px;
  }

  .skill-card h3 {
    margin-bottom: 12px;
  }

  .skill-card:hover h3,
  .skill-card:hover
  .skill-card__number {
    transform: none;
  }

  .skill-card__tags {
    gap: 6px;
    padding-top: 22px;
  }

  .skill-card__tags span {
    padding: 6px 8px;
  }

  .reveal,
  .skills__header.reveal,
  .reveal--one,
  .reveal--two,
  .reveal--three,
  .reveal--four {
    transform:
      translateY(22px);

    filter: none;
  }

  .reveal.is-visible,
  .skills__header.reveal.is-visible,
  .reveal--one.is-visible,
  .reveal--two.is-visible,
  .reveal--three.is-visible,
  .reveal--four.is-visible {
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
  .skills__header.reveal,
  .reveal--one,
  .reveal--two,
  .reveal--three,
  .reveal--four {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }

  .skill-card,
  .skill-card__number,
  .skill-card h3,
  .skill-card__tags span {
    animation: none;
    transition: none;
  }
}
</style>