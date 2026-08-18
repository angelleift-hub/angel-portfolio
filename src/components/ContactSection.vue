<script setup>
import {
  onBeforeUnmount,
  onMounted,
  ref
} from 'vue'

const contactRef = ref(null)
const footerRef = ref(null)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const elements = [
    contactRef.value,
    footerRef.value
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
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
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
    id="contact"
    class="contact"
  >
    <div
      ref="contactRef"
      class="container contact__inner"
    >
      <div class="contact__content">
        <span class="section-label">
          LET'S WORK TOGETHER
        </span>

        <h2>
          Let's build
          <span>something useful.</span>
        </h2>

        <p>
          I'm open to opportunities where I can contribute, learn,
          and build practical digital products — from responsive
          websites to full-stack web applications and software projects.
        </p>

        <a
          href="mailto:angelleiftranola18@gmail.com"
          class="contact__button"
        >
          Send Me an Email

          <span>↗</span>
        </a>
      </div>

      <div class="contact__aside">
        <div class="contact__availability">
          <span class="contact__status"></span>

          <div>
            <strong>
              Open to opportunities
            </strong>

            <p>
              Freelance · Remote · Software Development
            </p>
          </div>
        </div>

        <div class="contact__links">
          <span>
            FIND ME ONLINE
          </span>

          <a
            href="https://github.com/angelleift-hub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <span>↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/angel-leift-ra%C3%B1ola-940252426/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <span>↗</span>
          </a>

          <a
            href="mailto:angelleiftranola18@gmail.com"
          >
            <span>
              angelleiftranola18@gmail.com
            </span>

            <span>↗</span>
          </a>
        </div>
      </div>
    </div>

    <footer
      ref="footerRef"
      class="footer"
    >
      <div class="container footer__inner">
        <div>
          <strong>AR</strong>

          <span>
            Angel Rañola
          </span>
        </div>

        <p>
          Designed & built with Vue.js
        </p>

        <a href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  overflow: hidden;
  padding-top: 120px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}


/* =========================
   BACKGROUND GLOW
========================= */

.contact::before {
  content: "";
  position: absolute;

  width: 650px;
  height: 650px;

  left: -280px;
  bottom: -330px;

  border-radius: 50%;

  background:
    radial-gradient(
      circle,
      rgba(91, 108, 255, 0.16),
      rgba(139, 92, 246, 0.05) 40%,
      transparent 68%
    );

  pointer-events: none;

  animation:
    contactGlow 8s ease-in-out infinite alternate;
}

@keyframes contactGlow {
  from {
    transform:
      translate3d(0, 0, 0)
      scale(1);
  }

  to {
    transform:
      translate3d(30px, -20px, 0)
      scale(1.08);
  }
}


/* =========================
   LAYOUT
========================= */

.contact__inner {
  position: relative;
  z-index: 1;

  display: grid;

  grid-template-columns:
    1.15fr
    0.85fr;

  gap: 100px;

  padding-bottom: 110px;
}


/* =========================
   SECTION LABEL
========================= */

.section-label {
  display: block;

  margin-bottom: 18px;

  color: var(--accent-blue);

  font-size:
    var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.14em;

  opacity: 0;

  transform:
    translateY(14px);

  transition:
    opacity 0.6s ease,
    transform 0.7s
      cubic-bezier(0.22, 1, 0.36, 1);
}


/* =========================
   HEADING
========================= */

.contact__content h2 {
  max-width: 680px;

  font-size:
    var(--heading-xl);

  line-height:
    var(--leading-tight);

  letter-spacing: -0.05em;

  opacity: 0;

  transform:
    translate3d(
      0,
      30px,
      0
    );

  filter: blur(6px);

  transition:
    opacity 0.8s ease 0.08s,
    transform 0.85s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.08s,
    filter 0.8s ease 0.08s;
}

.contact__content h2 span {
  display: block;

  background:
    linear-gradient(
      90deg,
      var(--accent-blue),
      var(--accent-purple),
      #9ba8ff,
      var(--accent-blue)
    );

  background-size: 250% 100%;

  -webkit-background-clip: text;
  background-clip: text;

  color: transparent;

  animation:
    contactGradient 7s ease-in-out infinite;
}

@keyframes contactGradient {
  0%,
  100% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }
}


/* =========================
   DESCRIPTION
========================= */

.contact__content > p {
  max-width: 590px;

  margin-top: 28px;

  color:
    var(--text-secondary);

  font-size:
    var(--text-md);

  line-height:
    var(--leading-relaxed);

  opacity: 0;

  transform:
    translateY(22px);

  transition:
    opacity 0.7s ease 0.2s,
    transform 0.75s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.2s;
}


/* =========================
   CONTACT BUTTON
========================= */

.contact__button {
  position: relative;

  width: fit-content;
  min-height: 52px;

  display: inline-flex;
  align-items: center;

  gap: 24px;

  margin-top: 34px;
  padding: 0 22px;

  overflow: hidden;

  border-radius: 10px;

  background:
    linear-gradient(
      135deg,
      var(--accent-blue),
      var(--accent-purple)
    );

  color: white;

  font-size:
    var(--text-sm);

  font-weight: 700;

  opacity: 0;

  transform:
    translateY(18px);

  box-shadow:
    0 0 0
    rgba(91, 108, 255, 0);

  transition:
    opacity 0.65s ease 0.3s,
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.contact__button::before {
  content: "";

  position: absolute;

  top: -50%;
  left: -80%;

  width: 45%;
  height: 200%;

  background:
    linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );

  transform:
    rotate(18deg);

  transition:
    left 0.55s ease;
}

.contact__button:hover {
  transform:
    translateY(-3px);

  box-shadow:
    0 16px 40px
    rgba(91, 108, 255, 0.22);
}

.contact__button:hover::before {
  left: 140%;
}

.contact__button > span {
  position: relative;

  transition:
    transform 0.25s ease;
}

.contact__button:hover > span {
  transform:
    translate3d(
      3px,
      -3px,
      0
    );
}


/* =========================
   RIGHT SIDE
========================= */

.contact__aside {
  align-self: end;

  opacity: 0;

  transform:
    translate3d(
      32px,
      20px,
      0
    );

  filter: blur(5px);

  transition:
    opacity 0.8s ease 0.2s,
    transform 0.85s
      cubic-bezier(0.22, 1, 0.36, 1)
      0.2s,
    filter 0.8s ease 0.2s;
}


/* =========================
   AVAILABILITY
========================= */

.contact__availability {
  display: flex;
  align-items: flex-start;

  gap: 14px;

  padding-bottom: 28px;

  border-bottom:
    1px solid
    rgba(255, 255, 255, 0.1);
}

.contact__status {
  position: relative;

  width: 9px;
  height: 9px;

  flex-shrink: 0;

  margin-top: 6px;

  border-radius: 50%;

  background: #4ade80;

  box-shadow:
    0 0 16px
    rgba(74, 222, 128, 0.5);
}

.contact__status::after {
  content: "";

  position: absolute;
  inset: -5px;

  border:
    1px solid
    rgba(74, 222, 128, 0.35);

  border-radius: 50%;

  animation:
    availabilityPulse
    2.4s ease-out infinite;
}

@keyframes availabilityPulse {
  0% {
    opacity: 0.8;
    transform: scale(0.5);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(1.7);
  }
}

.contact__availability strong {
  display: block;

  margin-bottom: 6px;

  font-size:
    var(--text-base);

  line-height:
    var(--leading-heading);
}

.contact__availability p {
  color:
    var(--text-secondary);

  font-size:
    var(--text-sm);

  line-height:
    var(--leading-body);
}


/* =========================
   ONLINE LINKS
========================= */

.contact__links {
  margin-top: 30px;
}

.contact__links > span {
  display: block;

  margin-bottom: 14px;

  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);

  font-weight: 700;

  letter-spacing: 0.12em;
}

.contact__links a {
  display: flex;

  justify-content:
    space-between;

  align-items: center;

  gap: 20px;

  padding: 15px 0;

  border-bottom:
    1px solid
    rgba(255, 255, 255, 0.08);

  color:
    var(--text-secondary);

  font-size:
    var(--text-sm);

  opacity: 0;

  transform:
    translateX(16px);

  transition:
    opacity 0.5s ease,
    transform 0.5s
      cubic-bezier(0.22, 1, 0.36, 1),
    color 0.2s ease,
    padding-left 0.2s ease;
}

.contact__links a:nth-of-type(1) {
  transition-delay: 0.38s;
}

.contact__links a:nth-of-type(2) {
  transition-delay: 0.46s;
}

.contact__links a:nth-of-type(3) {
  transition-delay: 0.54s;
}

.contact__links a:hover {
  padding-left: 6px;

  color:
    var(--text-primary);
}

.contact__links a > span:last-child {
  transition:
    transform 0.25s ease;
}

.contact__links a:hover
> span:last-child {
  transform:
    translate3d(
      3px,
      -3px,
      0
    );
}


/* =========================
   VISIBLE STATE
========================= */

.contact__inner.is-visible
.section-label,

.contact__inner.is-visible
.contact__content h2,

.contact__inner.is-visible
.contact__content > p,

.contact__inner.is-visible
.contact__button,

.contact__inner.is-visible
.contact__aside,

.contact__inner.is-visible
.contact__links a {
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
   FOOTER
========================= */

.footer {
  position: relative;
  z-index: 1;

  border-top:
    1px solid
    rgba(255, 255, 255, 0.08);

  opacity: 0;

  transform:
    translateY(16px);

  transition:
    opacity 0.7s ease,
    transform 0.7s
      cubic-bezier(0.22, 1, 0.36, 1);
}

.footer.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.footer__inner {
  min-height: 90px;

  display: grid;

  grid-template-columns:
    1fr
    auto
    1fr;

  align-items: center;

  gap: 30px;
}

.footer__inner > div {
  display: flex;
  align-items: center;

  gap: 12px;
}

.footer__inner strong {
  width: 34px;
  height: 34px;

  flex-shrink: 0;

  display: grid;
  place-items: center;

  border:
    1px solid
    rgba(255, 255, 255, 0.2);

  border-radius: 8px;

  background:
    rgba(255, 255, 255, 0.025);

  color:
    var(--text-primary);

  font-size:
    var(--text-xs);

  font-weight: 700;

  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}

.footer__inner > div:hover strong {
  border-color:
    rgba(143, 160, 255, 0.45);

  box-shadow:
    0 0 20px
    rgba(91, 108, 255, 0.12);

  transform:
    translateY(-2px);
}

.footer__inner span,
.footer__inner p,
.footer__inner a {
  color:
    var(--text-secondary);

  font-size:
    var(--text-xs);
}

.footer__inner > div span {
  font-weight: 600;
}

.footer__inner p {
  text-align: center;
}

.footer__inner > a {
  justify-self: end;

  white-space: nowrap;

  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.footer__inner > a:hover {
  color:
    var(--text-primary);

  transform:
    translateY(-2px);
}


/* =========================
   TABLET
========================= */

@media (max-width: 850px) {
  .contact {
    padding-top: 90px;
  }

  .contact__inner {
    grid-template-columns: 1fr;
    gap: 60px;
    padding-bottom: 80px;
  }

  .contact__aside {
    align-self: stretch;

    transform:
      translateY(24px);
  }

  .contact__inner.is-visible
  .contact__aside {
    transform:
      translateY(0);
  }
}


/* =========================
   MOBILE
========================= */

@media (max-width: 650px) {
  .contact {
    padding-top: 56px;
  }

  .contact::before {
    width: 380px;
    height: 380px;

    left: -220px;
    bottom: -150px;
  }

  .contact__inner {
    gap: 42px;
    padding-bottom: 64px;
  }

  .section-label {
    margin-bottom: 12px;
    letter-spacing: 0.1em;
  }

  .contact__content h2 {
    max-width: 320px;
    letter-spacing: -0.035em;
    filter: none;
  }

  .contact__content > p {
    max-width: 330px;

    margin-top: 20px;

    font-size:
      var(--text-base);

    line-height:
      var(--leading-body);
  }

  .contact__button {
    min-height: 46px;

    margin-top: 26px;

    padding: 0 18px;
  }

  .contact__aside {
    filter: none;
  }

  .contact__availability {
    padding-bottom: 22px;
  }

  .contact__links {
    margin-top: 24px;
  }

  .contact__links a {
    gap: 12px;
  }

  .contact__links a
  > span:first-child {
    min-width: 0;

    overflow-wrap:
      anywhere;
  }


  /* =========================
     MOBILE FOOTER
  ========================= */

  .footer__inner {
    min-height: auto;

    display: grid;

    grid-template-columns:
      minmax(0, 1fr)
      auto;

    grid-template-areas:
      "identity top"
      "credit credit";

    align-items: center;

    column-gap: 20px;
    row-gap: 18px;

    padding:
      24px 0
      26px;
  }

  .footer__inner > div {
    grid-area: identity;

    min-width: 0;

    gap: 10px;
  }

  .footer__inner strong {
    width: 32px;
    height: 32px;

    border-radius: 7px;
  }

  .footer__inner > div span {
    color:
      var(--text-primary);

    font-weight: 600;

    white-space: nowrap;
  }

  .footer__inner > a {
    grid-area: top;

    align-self: center;
    justify-self: end;

    color:
      var(--text-secondary);

    white-space: nowrap;
  }

  .footer__inner p {
    grid-area: credit;

    width: 100%;

    margin: 0;

    padding-top: 16px;

    border-top:
      1px solid
      rgba(255, 255, 255, 0.07);

    color:
      rgba(255, 255, 255, 0.42);

    text-align: left;
  }
}


/* =========================
   REDUCED MOTION
========================= */

@media (
  prefers-reduced-motion: reduce
) {
  .contact::before,
  .contact__content h2 span,
  .contact__status::after {
    animation: none;
  }

  .section-label,
  .contact__content h2,
  .contact__content > p,
  .contact__button,
  .contact__aside,
  .contact__links a,
  .footer {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
</style>