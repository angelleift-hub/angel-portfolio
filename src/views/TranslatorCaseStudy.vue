<script setup>
import {
  onBeforeUnmount,
  onMounted
} from 'vue'

const projectImage = (filename) => (
  `${import.meta.env.BASE_URL}images/projects/translator/${filename}`
)

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const revealElements = document.querySelectorAll(
    [
      '.translator-case__section-heading',
      '.translator-case__hero-visual',
      '.translator-case__overview-grid article',
      '.translator-case__evolution-grid article',
      '.translator-case__performance-image',
      '.translator-case__metric',
      '.translator-pipeline__node',
      '.translator-case__challenge-grid article',
      '.translator-case__outcome-copy',
      '.translator-case__outcome-card',
      '.translator-case__closing'
    ].join(',')
  )

  revealElements.forEach((element) => {
    element.classList.add('translator-reveal')

    const parent = element.parentElement

    if (!parent) return

    const siblings = Array.from(
      parent.children
    )

    const position = siblings.indexOf(
      element
    )

    element.style.setProperty(
      '--reveal-delay',
      `${Math.min(
        Math.max(position, 0) * 70,
        280
      )}ms`
    )
  })

  if (reduceMotion) {
    revealElements.forEach((element) => {
      element.classList.add('is-visible')
    })

    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        entry.target.classList.add(
          'is-visible'
        )

        observer?.unobserve(
          entry.target
        )
      })
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px'
    }
  )

  revealElements.forEach((element) => {
    observer.observe(element)
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <main class="translator-case">
    <section class="translator-case__hero">
      <div class="container">
        <div class="translator-case__eyebrow">
          CASE STUDY / 2026
        </div>

        <div class="translator-case__hero-grid">
          <div class="translator-case__intro">
            <h1>
              English–Bikol Partido
              <span>Browser Translator</span>
            </h1>

            <p>
              A bidirectional neural machine translation application for
              Bikol Partido, combining custom corpus development,
              fine-tuned Marian models, quantized ONNX exports, and
              fully client-side browser inference.
            </p>

            <div class="translator-case__tags">
              <span>Python</span>
              <span>Marian</span>
              <span>NLP</span>
              <span>ONNX</span>
              <span>Transformers.js</span>
              <span>Vue 3</span>
            </div>

            <div class="translator-case__hero-links">
              <a
                href="https://english-bikol-partido-vue.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                class="translator-case__primary-link"
              >
                Try Live Translator ↗
              </a>

              <a
                href="https://github.com/angelleift-hub/english-bikol-partido-vue"
                target="_blank"
                rel="noopener noreferrer"
                class="translator-case__secondary-link"
              >
                View Source Code ↗
              </a>
            </div>
          </div>

          <div class="translator-case__hero-visual">
            <div class="translator-case__visual-label">
              <span>LIVE BROWSER APPLICATION</span>
              <strong>Bidirectional translation</strong>
            </div>

            <img
              :src="projectImage('UI.png')"
              alt="English and Bikol Partido browser translator interface"
            >
          </div>
        </div>
      </div>
    </section>

    <section class="translator-case__overview">
      <div class="container">
        <div class="translator-case__section-heading">
          <span>01 / OVERVIEW</span>

          <h2>
            Language research
            <strong>turned into a working product.</strong>
          </h2>

          <p>
            The project began as an RNN-based academic study and evolved
            into a deployable browser application using modern
            sequence-to-sequence models and browser-compatible inference.
          </p>
        </div>

        <div class="translator-case__overview-grid">
          <article>
            <span>RESEARCH FOUNDATION</span>

            <h3>Corpus and model development</h3>

            <p>
              Built and prepared a custom English–Bikol Partido parallel
              corpus, worked with language experts, trained translation
              models, and evaluated outputs using automatic and human
              assessment methods.
            </p>

            <ul>
              <li>Custom parallel sentence pairs</li>
              <li>Cleaning, normalization, and dataset splitting</li>
              <li>Forward and reverse translation models</li>
              <li>BLEU, chrF, and qualitative evaluation</li>
            </ul>
          </article>

          <article>
            <span>WORKING APPLICATION</span>

            <h3>Translation inside the browser</h3>

            <p>
              Converted the trained models into validated, quantized ONNX
              graphs and integrated them into a Vue application where the
              translation pipeline runs locally through a Web Worker.
            </p>

            <ul>
              <li>English ↔ Bikol Partido translation</li>
              <li>Client-side ONNX Runtime inference</li>
              <li>Cached browser models after first download</li>
              <li>No server-side translation API required</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="translator-case__evolution">
      <div class="container">
        <div class="translator-case__section-heading">
          <span>02 / PROJECT EVOLUTION</span>

          <h2>
            From thesis prototype
            <strong>to a public browser demo.</strong>
          </h2>
        </div>

        <div class="translator-case__evolution-grid">
          <article>
            <span>01</span>
            <h3>RNN foundation</h3>
            <p>
              Established the original research problem, developed the
              corpus, and explored recurrent neural-network translation.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Marian rebuild</h3>
            <p>
              Fine-tuned dedicated forward and reverse Marian models and
              evaluated each translation direction independently.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Browser deployment</h3>
            <p>
              Exported q8 ONNX models and connected them to a responsive
              Vue interface using Transformers.js and Web Workers.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="translator-case__performance">
      <div class="container">
        <div class="translator-case__section-heading">
          <span>03 / MODEL PERFORMANCE</span>

          <h2>
            Tracking improvement
            <strong>across both directions.</strong>
          </h2>

          <p>
            Validation chrF and BLEU were monitored across training epochs.
            The best chrF checkpoints were retained for the browser models.
          </p>
        </div>

        <div class="translator-case__performance-image">
          <img
            :src="projectImage('graph.png')"
            alt="Validation chrF and BLEU performance for the forward and reverse Marian translation models"
          >
        </div>

        <div class="translator-case__metrics">
          <article class="translator-case__metric">
            <span>ENGLISH → BIKOL PARTIDO</span>
            <strong>48.81</strong>
            <p>Best validation chrF at Epoch 14</p>
          </article>

          <article class="translator-case__metric">
            <span>BIKOL PARTIDO → ENGLISH</span>
            <strong>42.62</strong>
            <p>Best validation chrF at Epoch 7</p>
          </article>

          <article class="translator-case__metric">
            <span>MODEL FORMAT</span>
            <strong>q8</strong>
            <p>Quantized ONNX for browser deployment</p>
          </article>
        </div>

        <p class="translator-case__performance-note">
          The current results reflect a low-resource dataset. Human review
          remains recommended, and future iterations will focus on targeted
          corpus expansion and retraining.
        </p>
      </div>
    </section>

    <section class="translator-case__architecture">
      <div class="container">
        <div class="translator-case__section-heading">
          <span>04 / DEPLOYMENT ARCHITECTURE</span>

          <h2>
            From custom corpus
            <strong>to local browser inference.</strong>
          </h2>

          <p>
            Each stage transforms the research model into a public-facing
            application that performs inference on the user's device.
          </p>
        </div>

        <div class="translator-pipeline">
          <div class="translator-pipeline__grid">
            <article class="translator-pipeline__node translator-pipeline__node--one">
              <span>01 / DATA</span>
              <h3>Custom parallel corpus</h3>
              <p>English ↔ Bikol Partido sentence pairs</p>
              <small>Cleaning · Splitting · Tokenization</small>
            </article>

            <article class="translator-pipeline__node translator-pipeline__node--two">
              <span>02 / TRAINING</span>
              <h3>Marian models</h3>
              <p>Dedicated forward and reverse pipelines</p>
              <small>PyTorch · BLEU · chrF</small>
            </article>

            <article class="translator-pipeline__node translator-pipeline__node--three">
              <span>03 / OPTIMIZATION</span>
              <h3>Quantized ONNX</h3>
              <p>Validated q8 browser model graphs</p>
              <small>Optimum · ONNX Runtime</small>
            </article>

            <article class="translator-pipeline__node translator-pipeline__node--four">
              <span>04 / HOSTING</span>
              <h3>Hugging Face</h3>
              <p>Public forward and reverse model repositories</p>
              <small>Versioned · Reusable</small>
            </article>

            <article class="translator-pipeline__node translator-pipeline__node--five">
              <span>05 / APPLICATION</span>
              <h3>Vue + Transformers.js</h3>
              <p>Loads the selected translation direction</p>
              <small>Vite · Web Worker</small>
            </article>

            <article class="translator-pipeline__node translator-pipeline__node--six">
              <span>06 / INFERENCE</span>
              <h3>User's browser</h3>
              <p>Private, client-side model execution</p>
              <small>WASM · Cached models</small>
            </article>
          </div>

          <div class="translator-pipeline__result">
            <span>✓</span>
            <div>
              <strong>Browser-first deployment</strong>
              <p>
                Translation runs locally after model loading, without a
                server-side inference API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="translator-case__challenges">
      <div class="container">
        <div class="translator-case__section-heading">
          <span>05 / CHALLENGES & SOLUTIONS</span>

          <h2>
            Solving the gap
            <strong>between training and deployment.</strong>
          </h2>
        </div>

        <div class="translator-case__challenge-grid">
          <article>
            <div>01</div>
            <span>LOW-RESOURCE DATA</span>
            <h3>Model quality is limited by corpus coverage.</h3>
            <p>
              A small regional-language corpus cannot represent every
              expression, structure, and context required for consistently
              accurate translation.
            </p>
            <section>
              <span>RESPONSE</span>
              <p>
                Preserved fixed evaluation sets, documented model limits,
                and planned targeted corpus expansion based on observed
                translation errors.
              </p>
            </section>
          </article>

          <article>
            <div>02</div>
            <span>ONNX COMPATIBILITY</span>
            <h3>The first browser exports failed strict validation.</h3>
            <p>
              Initial merged decoder graphs contained incompatible inferred
              shapes and could not be relied on for browser execution.
            </p>
            <section>
              <span>SOLUTION</span>
              <p>
                Built a clean export environment, disabled incompatible graph
                slimming, and required full ONNX and Runtime validation before
                deployment.
              </p>
            </section>
          </article>

          <article>
            <div>03</div>
            <span>PRODUCTION BUNDLING</span>
            <h3>The worker succeeded locally but failed after deployment.</h3>
            <p>
              The development server resolved package imports, while the
              initial production worker was emitted as an unbundled static
              asset.
            </p>
            <section>
              <span>SOLUTION</span>
              <p>
                Bundled the worker through Vite's worker import, validated it
                with a production preview, and redeployed the corrected build.
              </p>
            </section>
          </article>
        </div>
      </div>
    </section>

    <section class="translator-case__outcome">
      <div class="container">
        <div class="translator-case__outcome-grid">
          <div class="translator-case__outcome-copy">
            <div class="translator-case__section-heading">
              <span>06 / OUTCOME</span>

              <h2>
                A research model
                <strong>people can actually try.</strong>
              </h2>
            </div>

            <p>
              The project now delivers bidirectional translation through a
              public, responsive interface. Models are downloaded on first
              use, cached for reuse, and executed locally in the browser.
            </p>

            <p>
              The current deployment is a working baseline rather than a
              claim of complete linguistic coverage. It creates a practical
              foundation for structured error analysis, corpus growth, and
              future model versions.
            </p>
          </div>

          <div class="translator-case__outcome-card">
            <span>WHAT THIS PROJECT STRENGTHENED</span>

            <blockquote>
              Connecting language research, model engineering, and frontend
              development into one deployable machine-learning product.
            </blockquote>

            <div class="translator-case__outcome-list">
              <div>
                <span>01</span>
                <p>Corpus preparation and NLP evaluation</p>
              </div>

              <div>
                <span>02</span>
                <p>Seq2seq fine-tuning and model comparison</p>
              </div>

              <div>
                <span>03</span>
                <p>ONNX conversion and browser optimization</p>
              </div>

              <div>
                <span>04</span>
                <p>Production debugging and web deployment</p>
              </div>
            </div>
          </div>
        </div>

        <div class="translator-case__closing">
          <RouterLink
            to="/#projects"
            class="translator-case__back-link"
          >
            ← Back to Projects
          </RouterLink>

          <a
            href="https://english-bikol-partido-vue.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            class="translator-case__closing-link"
          >
            Open Live Translator ↗
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.translator-case {
  min-height: 100vh;
  background: var(--bg-dark);
}

.translator-case__hero {
  padding: 110px 0 130px;
  overflow: hidden;
}

.translator-case__eyebrow {
  margin-bottom: 34px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.translator-case__hero-grid {
  display: grid;
  grid-template-columns: 0.82fr 1.18fr;
  gap: 64px;
  align-items: center;
}

.translator-case__intro h1 {
  max-width: 680px;
  font-size: var(--heading-xl);
  line-height: var(--leading-tight);
  letter-spacing: -0.05em;
}

.translator-case__intro h1 span {
  display: block;
  color: var(--text-secondary);
}

.translator-case__intro > p {
  max-width: 610px;
  margin-top: 28px;
  color: var(--text-secondary);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

.translator-case__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 30px;
}

.translator-case__tags span {
  padding: 7px 10px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-secondary);
  font-size: var(--text-xs);
}

.translator-case__hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.translator-case__primary-link,
.translator-case__secondary-link {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  border-radius: 10px;
  font-size: var(--text-sm);
  font-weight: 700;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.translator-case__primary-link {
  background: linear-gradient(
    135deg,
    var(--accent-blue),
    var(--accent-purple)
  );
  color: white;
}

.translator-case__secondary-link {
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--text-secondary);
}

.translator-case__primary-link:hover,
.translator-case__secondary-link:hover {
  transform: translateY(-2px);
}

.translator-case__primary-link:hover {
  box-shadow: 0 16px 40px rgba(91, 108, 255, 0.18);
}

.translator-case__secondary-link:hover {
  border-color: rgba(91, 108, 255, 0.55);
  color: var(--text-primary);
}

.translator-case__hero-visual,
.translator-case__performance-image {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 20px;
  background: var(--bg-dark-soft);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
}

.translator-case__visual-label {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 13px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.translator-case__visual-label span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.translator-case__visual-label strong {
  color: var(--text-secondary);
  font-size: var(--text-xs);
  font-weight: 500;
}

.translator-case__hero-visual img,
.translator-case__performance-image img {
  width: 100%;
  display: block;
}

.translator-case__overview,
.translator-case__evolution,
.translator-case__performance,
.translator-case__architecture,
.translator-case__challenges,
.translator-case__outcome {
  padding: 110px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.translator-case__section-heading {
  max-width: 820px;
  margin-bottom: 52px;
}

.translator-case__section-heading > span {
  display: block;
  margin-bottom: 16px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.translator-case__section-heading h2 {
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.translator-case__section-heading h2 strong {
  display: block;
  color: var(--text-secondary);
  font-weight: 700;
}

.translator-case__section-heading > p {
  max-width: 700px;
  margin-top: 22px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.translator-case__overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.translator-case__overview-grid article,
.translator-case__evolution-grid article,
.translator-case__challenge-grid > article {
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
}

.translator-case__overview-grid article {
  padding: 32px;
}

.translator-case__overview-grid article > span,
.translator-case__challenge-grid > article > span,
.translator-case__outcome-card > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.translator-case__overview-grid h3 {
  margin-top: 14px;
  font-size: var(--heading-sm);
  line-height: var(--leading-heading);
}

.translator-case__overview-grid p,
.translator-case__challenge-grid > article > p,
.translator-case__outcome-copy > p {
  margin-top: 16px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.translator-case__overview-grid ul {
  display: grid;
  gap: 9px;
  margin-top: 24px;
  padding-left: 18px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__evolution-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.translator-case__evolution-grid article {
  padding: 28px;
}

.translator-case__evolution-grid article > span {
  color: var(--accent-blue);
  font-size: var(--text-sm);
  font-weight: 700;
}

.translator-case__evolution-grid h3 {
  margin-top: 18px;
  font-size: var(--text-lg);
}

.translator-case__evolution-grid p {
  margin-top: 13px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__performance-image {
  margin-top: 44px;
}

.translator-case__metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 18px;
}

.translator-case__metric {
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
}

.translator-case__metric > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.11em;
}

.translator-case__metric strong {
  display: block;
  margin-top: 14px;
  font-size: 38px;
  line-height: 1;
}

.translator-case__metric p {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__performance-note {
  max-width: 820px;
  margin-top: 24px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-pipeline {
  margin-top: 48px;
}

.translator-pipeline__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 72px 56px;
}

.translator-pipeline__node {
  position: relative;
  min-width: 0;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.03);
}

.translator-pipeline__node::before {
  content: '';
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 0;
  width: 4px;
  border-radius: 999px;
  background: var(--accent-blue);
}

.translator-pipeline__node--four::before,
.translator-pipeline__node--five::before,
.translator-pipeline__node--six::before {
  left: auto;
  right: 0;
  background: #55d6c2;
}

.translator-pipeline__node > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.translator-pipeline__node h3 {
  margin-top: 16px;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.translator-pipeline__node p {
  margin-top: 10px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-pipeline__node small {
  display: block;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: #7f8ba3;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.translator-pipeline__node--one {
  grid-column: 1;
  grid-row: 1;
}

.translator-pipeline__node--two {
  grid-column: 2;
  grid-row: 1;
}

.translator-pipeline__node--three {
  grid-column: 3;
  grid-row: 1;
}

.translator-pipeline__node--four {
  grid-column: 3;
  grid-row: 2;
}

.translator-pipeline__node--five {
  grid-column: 2;
  grid-row: 2;
}

.translator-pipeline__node--six {
  grid-column: 1;
  grid-row: 2;
}

.translator-pipeline__node--one::after,
.translator-pipeline__node--two::after,
.translator-pipeline__node--four::after,
.translator-pipeline__node--five::after,
.translator-pipeline__node--three::after {
  position: absolute;
  z-index: 2;
  color: var(--accent-blue);
  font-size: 32px;
  line-height: 1;
}

.translator-pipeline__node--one::after,
.translator-pipeline__node--two::after {
  content: '→';
  top: 50%;
  right: -45px;
  transform: translateY(-50%);
}

.translator-pipeline__node--three::after {
  content: '↓';
  bottom: -53px;
  left: 50%;
  transform: translateX(-50%);
}

.translator-pipeline__node--four::after,
.translator-pipeline__node--five::after {
  content: '←';
  top: 50%;
  left: -45px;
  transform: translateY(-50%);
}

.translator-pipeline__result {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 26px;
  padding: 24px 28px;
  border: 1px solid rgba(85, 214, 194, 0.28);
  border-radius: 18px;
  background: rgba(85, 214, 194, 0.055);
}

.translator-pipeline__result > span {
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(85, 214, 194, 0.16);
  color: #55d6c2;
  font-weight: 700;
}

.translator-pipeline__result strong {
  font-size: var(--text-base);
}

.translator-pipeline__result p {
  margin-top: 5px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__challenge-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.translator-case__challenge-grid > article {
  padding: 28px;
}

.translator-case__challenge-grid > article > div {
  margin-bottom: 28px;
  color: rgba(255, 255, 255, 0.2);
  font-size: var(--heading-md);
  font-weight: 700;
}

.translator-case__challenge-grid h3 {
  margin-top: 14px;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.translator-case__challenge-grid section {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.translator-case__challenge-grid section span {
  color: #55d6c2;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.translator-case__challenge-grid section p {
  margin-top: 10px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__outcome-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 70px;
  align-items: start;
}

.translator-case__outcome-card {
  padding: 34px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.03);
}

.translator-case__outcome-card blockquote {
  margin-top: 20px;
  color: var(--text-primary);
  font-size: var(--heading-sm);
  line-height: 1.4;
  letter-spacing: -0.02em;
}

.translator-case__outcome-list {
  display: grid;
  gap: 0;
  margin-top: 30px;
}

.translator-case__outcome-list > div {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.translator-case__outcome-list span {
  color: var(--accent-blue);
  font-size: var(--text-sm);
  font-weight: 700;
}

.translator-case__outcome-list p {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.translator-case__closing {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 90px;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.translator-case__back-link,
.translator-case__closing-link {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  font-weight: 700;
  transition: color 0.2s ease;
}

.translator-case__back-link:hover,
.translator-case__closing-link:hover {
  color: var(--text-primary);
}

.translator-reveal {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.7s ease var(--reveal-delay, 0ms),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)
      var(--reveal-delay, 0ms);
}

.translator-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .translator-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

@media (max-width: 1024px) {
  .translator-case__hero-grid,
  .translator-case__outcome-grid {
    grid-template-columns: 1fr;
  }

  .translator-case__hero-visual {
    max-width: 820px;
  }

  .translator-case__challenge-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 850px) {
  .translator-case__overview-grid,
  .translator-case__evolution-grid,
  .translator-case__metrics {
    grid-template-columns: 1fr;
  }

  .translator-pipeline__grid {
    grid-template-columns: 1fr;
    gap: 54px;
  }

  .translator-pipeline__node--one,
  .translator-pipeline__node--two,
  .translator-pipeline__node--three,
  .translator-pipeline__node--four,
  .translator-pipeline__node--five,
  .translator-pipeline__node--six {
    grid-column: auto;
    grid-row: auto;
  }

  .translator-pipeline__node::before,
  .translator-pipeline__node--four::before,
  .translator-pipeline__node--five::before,
  .translator-pipeline__node--six::before {
    right: auto;
    left: 0;
    background: var(--accent-blue);
  }

  .translator-pipeline__node--one::after,
  .translator-pipeline__node--two::after,
  .translator-pipeline__node--three::after,
  .translator-pipeline__node--four::after,
  .translator-pipeline__node--five::after {
    content: '↓';
    top: auto;
    right: auto;
    bottom: -45px;
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (max-width: 600px) {
  .translator-case__hero {
    padding: 82px 0 88px;
  }

  .translator-case__overview,
  .translator-case__evolution,
  .translator-case__performance,
  .translator-case__architecture,
  .translator-case__challenges,
  .translator-case__outcome {
    padding: 78px 0;
  }

  .translator-case__hero-grid {
    gap: 44px;
  }

  .translator-case__visual-label {
    align-items: flex-start;
    flex-direction: column;
    gap: 5px;
  }

  .translator-case__primary-link,
  .translator-case__secondary-link {
    width: 100%;
  }

  .translator-case__overview-grid article,
  .translator-case__evolution-grid article,
  .translator-case__metric,
  .translator-case__challenge-grid > article,
  .translator-pipeline__node,
  .translator-case__outcome-card {
    padding: 22px;
  }

  .translator-pipeline__result {
    align-items: flex-start;
    padding: 20px;
  }

  .translator-case__closing {
    align-items: flex-start;
    flex-direction: column;
    margin-top: 64px;
  }
}
</style>
