<script setup>
import {
  onBeforeUnmount,
  onMounted,
  ref
} from 'vue'

const headingRef = ref(null)
const leadRef = ref(null)
const storyOneRef = ref(null)
const storyTwoRef = ref(null)
const statsRef = ref(null)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const elements = [
    headingRef.value,
    leadRef.value,
    storyOneRef.value,
    storyTwoRef.value,
    statsRef.value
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
    id="about"
    class="about"
  >
    <div class="container about__inner">
      <div
        ref="headingRef"
        class="about__heading reveal"
      >
        <span class="section-label">
          ABOUT ME
        </span>

        <h2>
          I build by
          <span>
            learning through doing.
          </span>
        </h2>
      </div>

      <div class="about__content">
        <p
          ref="leadRef"
          class="about__lead reveal reveal--lead"
        >
          I'm a Computer Science graduate currently working in project
          administration while actively building and improving my
          software development skills through real-world projects.
        </p>

        <div class="about__story">
          <article
            ref="storyOneRef"
            class="
              about__story-block
              reveal
              reveal--story-one
            "
          >
            <span>
              HOW I GOT BACK INTO DEVELOPMENT
            </span>

            <p>
              My return to development started with building a website
              from a static interface and gradually expanding it into a
              more structured web application with dynamic content,
              API integration, administrative tools, and publishing
              workflows.
            </p>
          </article>

          <article
            ref="storyTwoRef"
            class="
              about__story-block
              reveal
              reveal--story-two
            "
          >
            <span>
              WHAT I'M BUILDING TOWARD
            </span>

            <p>
              I'm currently focused on strengthening my foundations in
              frontend development, backend systems, APIs, databases,
              and software architecture while continuously building
              projects that put those concepts into practice.
            </p>
          </article>
        </div>

        <div
          ref="statsRef"
          class="about__stats reveal reveal--stats"
        >
          <div class="about__stat">
            <strong>
              Vue 3
            </strong>

            <span>
              Current frontend stack
            </span>
          </div>

          <div class="about__stat">
            <strong>
              Full Stack
            </strong>

            <span>
              Frontend, backend, APIs, and databases
            </span>
          </div>

          <div class="about__stat">
            <strong>
              ML / NLP
            </strong>

            <span>
              RNN-based machine translation experience
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: clip;
  padding: 120px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.about::before {
  content: "";
  position: absolute;
  width: 440px;
  height: 440px;
  right: -260px;
  top: 25%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.08),
    transparent 70%
  );
  pointer-events: none;
}

.about__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 100px;
}

.section-label {
  display: block;
  margin-bottom: 18px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.about__heading h2 {
  max-width: 500px;
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.about__heading h2 span {
  display: block;
  color: var(--text-secondary);
}

.about__content {
  max-width: 700px;
}

.about__lead {
  margin-bottom: 32px;
  color: var(--text-primary);
  font-size: var(--text-md);
  line-height: var(--leading-body);
}


/* =========================
   STORY BLOCKS
========================= */

.about__story {
  display: grid;
  gap: 14px;
}

.about__story-block {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  padding: 24px 26px;

  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;

  background:
    rgba(255, 255, 255, 0.02);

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

.about__story-block::before {
  content: "";

  position: absolute;

  top: 0;
  left: 0;

  width: 2px;
  height: 100%;

  background: linear-gradient(
    180deg,
    var(--accent-blue),
    var(--accent-purple)
  );

  transition:
    width 0.3s ease,
    opacity 0.3s ease;
}

.about__story-block::after {
  content: "";

  position: absolute;
  inset: 0;

  z-index: -1;

  background: radial-gradient(
    circle at 0% 50%,
    rgba(91, 108, 255, 0.1),
    transparent 55%
  );

  opacity: 0;

  transition:
    opacity 0.35s ease;

  pointer-events: none;
}

.about__story-block:hover {
  transform: translateX(5px);

  border-color:
    rgba(143, 160, 255, 0.2);

  background:
    rgba(255, 255, 255, 0.028);

  box-shadow:
    0 18px 50px
    rgba(0, 0, 0, 0.16);
}

.about__story-block:hover::before {
  width: 3px;
}

.about__story-block:hover::after {
  opacity: 1;
}

.about__story-block > span {
  display: block;

  margin-bottom: 10px;

  color: var(--accent-blue);

  font-size: var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.12em;
}

.about__story-block p {
  color: var(--text-secondary);

  font-size: var(--text-base);

  line-height: var(--leading-body);
}


/* =========================
   STATS
========================= */

.about__stats {
  display: grid;

  grid-template-columns:
    repeat(3, 1fr);

  gap: 12px;

  margin-top: 28px;
}

.about__stat {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  padding: 20px;

  border:
    1px solid
    rgba(255, 255, 255, 0.09);

  border-radius: 14px;

  background:
    rgba(255, 255, 255, 0.025);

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

.about__stat::before {
  content: "";

  position: absolute;

  inset: 0;

  z-index: -1;

  background: linear-gradient(
    145deg,
    rgba(91, 108, 255, 0.1),
    rgba(139, 92, 246, 0.03)
  );

  opacity: 0;

  transition:
    opacity 0.3s ease;
}

.about__stat:hover {
  transform:
    translateY(-5px);

  border-color:
    rgba(143, 160, 255, 0.22);

  background:
    rgba(255, 255, 255, 0.032);

  box-shadow:
    0 18px 45px
    rgba(0, 0, 0, 0.18);
}

.about__stat:hover::before {
  opacity: 1;
}

.about__stat strong {
  display: block;

  margin-bottom: 7px;

  font-size:
    var(--text-base);

  line-height:
    var(--leading-heading);

  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.about__stat:hover strong {
  color: #aab5ff;

  transform:
    translateY(-1px);
}

.about__stat span {
  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  line-height: 1.5;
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


/* HEADING */

.about__heading.reveal {
  transform:
    translate3d(
      -28px,
      22px,
      0
    );
}

.about__heading.reveal.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* LEAD */

.reveal--lead {
  transition-delay: 0.06s;
}


/* STORY BLOCKS */

.reveal--story-one {
  transform:
    translate3d(
      30px,
      24px,
      0
    );

  transition-delay:
    0.1s;
}

.reveal--story-two {
  transform:
    translate3d(
      36px,
      24px,
      0
    );

  transition-delay:
    0.18s;
}

.reveal--story-one.is-visible,
.reveal--story-two.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* STATS */

.reveal--stats {
  transform:
    translate3d(
      0,
      26px,
      0
    );

  transition-delay:
    0.24s;
}

.reveal--stats.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* STAGGER INDIVIDUAL STATS */

.reveal--stats.is-visible
.about__stat {
  animation:
    statReveal 0.6s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    both;
}

.reveal--stats.is-visible
.about__stat:nth-child(1) {
  animation-delay: 0.05s;
}

.reveal--stats.is-visible
.about__stat:nth-child(2) {
  animation-delay: 0.13s;
}

.reveal--stats.is-visible
.about__stat:nth-child(3) {
  animation-delay: 0.21s;
}

@keyframes statReveal {
  from {
    opacity: 0;

    transform:
      translateY(16px)
      scale(0.97);
  }

  to {
    opacity: 1;

    transform:
      translateY(0)
      scale(1);
  }
}


/* =========================
   TABLET
========================= */

@media (max-width: 900px) {
  .about {
    padding: 90px 0;
  }

  .about__inner {
    grid-template-columns: 1fr;

    gap: 42px;
  }

  .about__heading.reveal,
  .reveal--story-one,
  .reveal--story-two {
    transform:
      translate3d(
        0,
        28px,
        0
      );
  }

  .about__heading.reveal.is-visible,
  .reveal--story-one.is-visible,
  .reveal--story-two.is-visible {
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
  .about {
    padding:
      56px 0 64px;
  }

  .about::before {
    display: none;
  }

  .about__inner {
    gap: 32px;
  }

  .section-label {
    margin-bottom: 12px;

    letter-spacing:
      0.1em;
  }

  .about__heading h2 {
    max-width: 320px;

    letter-spacing:
      -0.035em;
  }

  .about__content {
    max-width: 100%;
  }

  .about__lead {
    margin-bottom: 26px;
  }

  .about__story {
    gap: 10px;
  }

  .about__story-block {
    padding: 20px;
  }

  .about__story-block:hover {
    transform: none;
  }

  .about__story-block > span {
    margin-bottom: 8px;

    letter-spacing:
      0.1em;
  }

  .about__stats {
    grid-template-columns: 1fr;

    gap: 10px;

    margin-top: 24px;
  }

  .about__stat {
    padding: 18px;
  }

  .about__stat:hover {
    transform: none;
  }

  .reveal,
  .about__heading.reveal,
  .reveal--story-one,
  .reveal--story-two,
  .reveal--stats {
    transform:
      translateY(22px);

    filter: none;
  }

  .reveal.is-visible,
  .about__heading.reveal.is-visible,
  .reveal--story-one.is-visible,
  .reveal--story-two.is-visible,
  .reveal--stats.is-visible {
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
  .about__heading.reveal,
  .reveal--story-one,
  .reveal--story-two,
  .reveal--stats {
    opacity: 1;

    transform: none;

    filter: none;

    transition: none;
  }

  .about__story-block,
  .about__stat,
  .about__stat strong {
    animation: none;

    transition: none;
  }

  .reveal--stats.is-visible
  .about__stat {
    animation: none;
  }
}
</style>