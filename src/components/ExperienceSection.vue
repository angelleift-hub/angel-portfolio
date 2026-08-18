<script setup>
import {
  onBeforeUnmount,
  onMounted,
  ref
} from 'vue'

const headerRef = ref(null)
const professionalRef = ref(null)
const academicRef = ref(null)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const elements = [
    headerRef.value,
    professionalRef.value,
    academicRef.value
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
      threshold: 0.14,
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
    id="experience"
    class="experience"
  >
    <div class="container">
      <div
        ref="headerRef"
        class="experience__header reveal-header"
      >
        <span class="section-label">
          EXPERIENCE
        </span>

        <h2>
          Where administration
          <span>
            meets technology.
          </span>
        </h2>

        <p>
          My professional work combines project coordination,
          documentation, stakeholder support, and hands-on development
          of digital tools and web systems.
        </p>
      </div>

      <div class="experience__timeline">

        <!-- PROFESSIONAL EXPERIENCE -->
        <article
          ref="professionalRef"
          class="experience-item"
        >
          <div class="experience-item__meta">
            <span class="experience-item__year">
              CURRENT
            </span>

            <span class="experience-item__dot"></span>

            <span class="experience-item__line"></span>
          </div>

          <div class="experience-item__content">
            <div class="experience-item__top">
              <div>
                <h3>
                  Project Administrative Assistant IV
                </h3>

                <p class="experience-item__company">
                  Philippine Genome Center — Biobank Core Facility
                </p>
              </div>

              <span class="experience-item__type">
                Professional Experience
              </span>
            </div>

            <p class="experience-item__description">
              Supporting research and facility projects through
              coordination, documentation, procurement activities,
              stakeholder communication, and development of digital
              solutions that improve information management and
              administrative workflows.
            </p>

            <div class="experience-item__highlights">
              <div>
                <span>01</span>

                <p>
                  Developed and continuously improved a web platform
                  for the UP Biobank Network using Vue.js.
                </p>
              </div>

              <div>
                <span>02</span>

                <p>
                  Built administrative interfaces and content
                  management workflows for maintaining website data.
                </p>
              </div>

              <div>
                <span>03</span>

                <p>
                  Coordinate project documentation, procurement
                  requirements, meetings, and communication with
                  internal and external stakeholders.
                </p>
              </div>
            </div>

            <div class="experience-item__tags">
              <span>Web Development</span>
              <span>Project Coordination</span>
              <span>Documentation</span>
              <span>Technical Support</span>
            </div>
          </div>
        </article>

        <!-- ACADEMIC EXPERIENCE -->
        <article
          ref="academicRef"
          class="experience-item"
        >
          <div class="experience-item__meta">
            <span class="experience-item__year">
              ACADEMIC
            </span>

            <span class="experience-item__dot"></span>

            <span class="experience-item__line"></span>
          </div>

          <div class="experience-item__content">
            <div class="experience-item__top">
              <div>
                <h3>
                  BS Computer Science
                </h3>

                <p class="experience-item__company">
                  Software Development & Machine Learning
                </p>
              </div>

              <span class="experience-item__type">
                Academic Foundation
              </span>
            </div>

            <p class="experience-item__description">
              Built a foundation in programming, software development,
              databases, algorithms, and machine learning, including
              research in neural machine translation.
            </p>

            <div class="experience-item__highlights">
              <div>
                <span>01</span>

                <p>
                  Developed an English-to-Bikol Partido machine
                  translation project using recurrent neural networks.
                </p>
              </div>

              <div>
                <span>02</span>

                <p>
                  Worked with data preparation, model training,
                  evaluation, and application development.
                </p>
              </div>
            </div>

            <div class="experience-item__tags">
              <span>Computer Science</span>
              <span>Python</span>
              <span>Machine Learning</span>
              <span>NLP</span>
            </div>
          </div>
        </article>

      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  position: relative;
  overflow: clip;
  padding: 120px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.experience::before {
  content: "";
  position: absolute;
  width: 500px;
  height: 500px;
  left: -330px;
  top: 35%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(91, 108, 255, 0.07),
    transparent 70%
  );
  pointer-events: none;
}


/* =========================
   HEADER
========================= */

.experience__header {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin-bottom: 70px;
}

.section-label {
  display: block;
  margin-bottom: 18px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.experience__header h2 {
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.experience__header h2 span {
  display: block;
  color: var(--text-secondary);
}

.experience__header > p {
  max-width: 620px;
  margin-top: 20px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}


/* =========================
   TIMELINE
========================= */

.experience__timeline {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 0;
}

.experience-item {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 40px;
}


/* =========================
   TIMELINE META
========================= */

.experience-item__meta {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.experience-item__year {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;

  opacity: 0;
  transform: translateY(10px);

  transition:
    opacity 0.55s ease,
    transform 0.55s
      cubic-bezier(0.22, 1, 0.36, 1);
}

.experience-item__dot {
  position: relative;
  z-index: 2;

  width: 9px;
  height: 9px;

  margin-top: 16px;

  border: 2px solid var(--accent-blue);
  border-radius: 50%;

  background: var(--bg-dark);

  box-shadow:
    0 0 0 0 rgba(91, 108, 255, 0);

  opacity: 0;
  transform: scale(0.4);

  transition:
    opacity 0.4s ease 0.15s,
    transform 0.5s
      cubic-bezier(0.34, 1.56, 0.64, 1)
      0.15s,
    box-shadow 0.35s ease;
}

.experience-item__line {
  width: 1px;
  flex: 1;
  min-height: 80px;

  margin-left: 4px;

  background: linear-gradient(
    180deg,
    rgba(91, 108, 255, 0.65),
    rgba(139, 92, 246, 0.24),
    rgba(255, 255, 255, 0.08)
  );

  transform: scaleY(0);
  transform-origin: top;

  transition:
    transform 1s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.28s;
}


/* =========================
   CONTENT
========================= */

.experience-item__content {
  padding: 0 0 70px;

  opacity: 0;

  transform:
    translate3d(
      32px,
      18px,
      0
    );

  filter: blur(5px);

  transition:
    opacity 0.75s ease 0.1s,
    transform 0.85s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.1s,
    filter 0.75s ease 0.1s;
}


/* =========================
   TOP
========================= */

.experience-item__top {
  display: flex;
  justify-content: space-between;
  gap: 30px;

  padding-bottom: 24px;

  border-bottom:
    1px solid
    rgba(255, 255, 255, 0.09);
}

.experience-item h3 {
  margin-bottom: 8px;

  font-size:
    var(--heading-sm);

  line-height:
    var(--leading-heading);

  letter-spacing: -0.03em;
}

.experience-item__company {
  color:
    var(--text-secondary);

  font-size:
    var(--text-sm);

  line-height:
    var(--leading-body);
}

.experience-item__type {
  height: fit-content;

  padding: 7px 10px;

  border:
    1px solid
    rgba(255, 255, 255, 0.09);

  border-radius: 999px;

  background:
    rgba(255, 255, 255, 0.02);

  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  white-space: nowrap;

  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease;
}

.experience-item__content:hover
.experience-item__type {
  color: var(--text-primary);

  border-color:
    rgba(143, 160, 255, 0.2);

  background:
    rgba(91, 108, 255, 0.06);
}


/* =========================
   DESCRIPTION
========================= */

.experience-item__description {
  max-width: 780px;

  margin-top: 26px;

  color:
    var(--text-secondary);

  font-size:
    var(--text-base);

  line-height:
    var(--leading-relaxed);
}


/* =========================
   HIGHLIGHTS
========================= */

.experience-item__highlights {
  display: grid;
  gap: 14px;
  margin-top: 30px;
}

.experience-item__highlights > div {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 12px;

  opacity: 0;

  transform:
    translateX(14px);

  transition:
    opacity 0.55s ease,
    transform 0.6s
      cubic-bezier(0.22, 1, 0.36, 1);
}

.experience-item__highlights > div:nth-child(1) {
  transition-delay: 0.35s;
}

.experience-item__highlights > div:nth-child(2) {
  transition-delay: 0.43s;
}

.experience-item__highlights > div:nth-child(3) {
  transition-delay: 0.51s;
}

.experience-item__highlights span {
  color:
    var(--accent-blue);

  font-size:
    var(--text-xs);

  font-weight: 700;
}

.experience-item__highlights p {
  max-width: 700px;

  color:
    var(--text-secondary);

  font-size:
    var(--text-sm);

  line-height:
    var(--leading-body);
}


/* =========================
   TAGS
========================= */

.experience-item__tags {
  display: flex;
  flex-wrap: wrap;

  gap: 8px;

  margin-top: 30px;
}

.experience-item__tags span {
  padding: 7px 10px;

  border:
    1px solid
    rgba(255, 255, 255, 0.08);

  border-radius: 999px;

  background:
    rgba(255, 255, 255, 0.035);

  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  opacity: 0;

  transform:
    translateY(8px)
    scale(0.97);

  transition:
    opacity 0.45s ease,
    transform 0.45s
      cubic-bezier(0.22, 1, 0.36, 1),
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;
}

.experience-item__tags span:nth-child(1) {
  transition-delay: 0.48s;
}

.experience-item__tags span:nth-child(2) {
  transition-delay: 0.54s;
}

.experience-item__tags span:nth-child(3) {
  transition-delay: 0.60s;
}

.experience-item__tags span:nth-child(4) {
  transition-delay: 0.66s;
}

.experience-item__tags span:hover {
  color: var(--text-primary);

  border-color:
    rgba(143, 160, 255, 0.22);

  background:
    rgba(91, 108, 255, 0.07);

  transform:
    translateY(-2px);
}


/* =========================
   ITEM VISIBLE STATE
========================= */

.experience-item.is-visible
.experience-item__year {
  opacity: 1;
  transform: translateY(0);
}

.experience-item.is-visible
.experience-item__dot {
  opacity: 1;
  transform: scale(1);

  box-shadow:
    0 0 18px
    rgba(91, 108, 255, 0.42);
}

.experience-item.is-visible
.experience-item__line {
  transform: scaleY(1);
}

.experience-item.is-visible
.experience-item__content {
  opacity: 1;

  transform:
    translate3d(
      0,
      0,
      0
    );

  filter: blur(0);
}

.experience-item.is-visible
.experience-item__highlights > div {
  opacity: 1;
  transform: translateX(0);
}

.experience-item.is-visible
.experience-item__tags span {
  opacity: 1;

  transform:
    translateY(0)
    scale(1);
}


/* =========================
   HEADER REVEAL
========================= */

.reveal-header {
  opacity: 0;

  transform:
    translate3d(
      -24px,
      28px,
      0
    );

  filter: blur(5px);

  transition:
    opacity 0.8s ease,
    transform 0.85s
      cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.8s ease;
}

.reveal-header.is-visible {
  opacity: 1;

  transform:
    translate3d(
      0,
      0,
      0
    );

  filter: blur(0);
}


/* =========================
   TABLET
========================= */

@media (max-width: 800px) {
  .experience {
    padding: 90px 0;
  }

  .experience-item {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .experience-item__meta {
    flex-direction: row;
    align-items: center;
    gap: 10px;
  }

  .experience-item__dot {
    width: 7px;
    height: 7px;
    margin-top: 0;
  }

  .experience-item__line {
    width: auto;
    height: 1px;

    flex: 1;

    min-height: 0;

    margin: 0;

    transform:
      scaleX(0);

    transform-origin: left;
  }

  .experience-item.is-visible
  .experience-item__line {
    transform:
      scaleX(1);
  }

  .experience-item__content {
    padding-bottom: 60px;

    transform:
      translate3d(
        0,
        26px,
        0
      );
  }

  .experience-item.is-visible
  .experience-item__content {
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
  .experience {
    padding: 56px 0 64px;
  }

  .experience::before {
    display: none;
  }

  .experience__header {
    margin-bottom: 42px;
  }

  .section-label {
    margin-bottom: 12px;
    letter-spacing: 0.1em;
  }

  .experience__header h2 {
    max-width: 320px;
    letter-spacing: -0.035em;
  }

  .experience__header > p {
    max-width: 330px;
    margin-top: 18px;
  }

  .experience-item {
    gap: 14px;
  }

  .experience-item__meta {
    margin-bottom: 2px;
  }

  .experience-item__content {
    padding-bottom: 48px;
    filter: none;
  }

  .experience-item__top {
    flex-direction: column;
    gap: 14px;
    padding-bottom: 20px;
  }

  .experience-item__type {
    align-self: flex-start;
  }

  .experience-item__description {
    margin-top: 22px;
  }

  .experience-item__highlights {
    gap: 12px;
    margin-top: 24px;
  }

  .experience-item__highlights > div {
    grid-template-columns: 26px 1fr;
    gap: 10px;
  }

  .experience-item__tags {
    gap: 6px;
    margin-top: 24px;
  }

  .experience-item__tags span {
    padding: 6px 8px;
  }

  .reveal-header {
    transform:
      translateY(22px);

    filter: none;
  }

  .reveal-header.is-visible {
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
  .reveal-header,
  .experience-item__year,
  .experience-item__dot,
  .experience-item__content,
  .experience-item__highlights > div,
  .experience-item__tags span {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }

  .experience-item__line {
    transform: none;
    transition: none;
  }
}
</style>