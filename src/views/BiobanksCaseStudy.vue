<script setup>
import {
  onBeforeUnmount,
  onMounted
} from 'vue'

let observer = null

onMounted(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const revealElements = document.querySelectorAll(
    [
      '.case-study__section-heading',
      '.case-study__overview-grid article',
      '.case-study__wide-shot',
      '.case-study__feature-grid article',
      '.case-study__admin-heading',
      '.case-study__admin-image',
      '.case-study__admin-summary',
      '.case-study__activity-copy',
      '.case-study__activity-image',
      '.case-study__workflow-track article',
      '.case-study__workflow-arrow',
      '.architecture__node',
      '.architecture__connector',
      '.architecture__vertical-line',
      '.case-study__tech-grid article',
      '.case-study__challenge-grid > article',
      '.case-study__outcome-grid > div',
      '.case-study__closing'
    ].join(',')
  )

  revealElements.forEach((element) => {
    element.classList.add('case-reveal')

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
      element.classList.add(
        'is-visible'
      )
    })

    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return
        }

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
      rootMargin:
        '0px 0px -50px 0px'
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
  <main class="case-study">
    <section class="case-study__hero">
      <div class="container">
        <div class="case-study__eyebrow">
          CASE STUDY / 2026
        </div>

        <div class="case-study__hero-grid">
          <div class="case-study__intro">
            <h1>
              UP Biobanks Website
              <span>& Admin Dashboard</span>
            </h1>

            <p>
              A centralized digital platform for the UP Biobanking Network,
              combining a public-facing website with an administrative
              system for managing and publishing website content.
            </p>

            <div class="case-study__tags">
              <span>Vue 3</span>
              <span>Vite</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
              <span>REST API</span>
            </div>

            <a
              href="https://up-biobank-committee.upbiobanks.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              class="case-study__live-link"
            >
              Visit Live Website ↗
            </a>
          </div>

          <div class="case-study__hero-visual">
            <div class="case-study__public-shot">
              <div class="case-study__visual-label">
                <span>PUBLIC WEBSITE</span>
                <strong>UP Biobank Network</strong>
              </div>

              <img
                src="/images/projects/up-biobanks/Live.png"
                alt="UP Biobanks public website"
              >
            </div>

            <div class="case-study__admin-shot">
              <div class="case-study__visual-label">
                <span>ADMIN PORTAL</span>
                <strong>Management Dashboard</strong>
              </div>

              <img
                src="/images/projects/up-biobanks/Dashboard.png"
                alt="UP Biobanks admin dashboard"
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="case-study__overview">
      <div class="container">
        <div class="case-study__section-heading">
          <span>01 / OVERVIEW</span>

          <h2>
            One platform.
            <strong>Two experiences.</strong>
          </h2>
        </div>

        <div class="case-study__overview-grid">
          <article>
            <span>PUBLIC EXPERIENCE</span>

            <h3>Information & discovery</h3>

            <p>
              The public website presents biobank information, participating
              institutions, activities, research projects, and other content
              across the UP Biobanking Network.
            </p>

            <ul>
              <li>Biobank registry</li>
              <li>Member institutions</li>
              <li>Activities and updates</li>
              <li>Research projects</li>
              <li>Network visualization</li>
            </ul>
          </article>

          <article>
            <span>ADMIN EXPERIENCE</span>

            <h3>Management & publishing</h3>

            <p>
              The administrative portal provides a centralized workspace
              for maintaining website content and managing information
              displayed on the public platform.
            </p>

            <ul>
              <li>Dashboard overview</li>
              <li>Content management</li>
              <li>Biobank registry management</li>
              <li>Member management</li>
              <li>Publishing workflow</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    
    <section class="case-study__public">
  <div class="container">
    <div class="case-study__section-heading">
      <span>02 / PUBLIC EXPERIENCE</span>

      <h2>
        Exploring the
        <strong>UP Biobanking Network.</strong>
      </h2>

      <p class="case-study__section-copy">
        The public-facing website was designed to make biobank information,
        participating institutions, activities, and research projects easier
        to explore across the UP System.
      </p>
    </div>

    <div class="case-study__wide-shot">
      <img
        src="/images/projects/up-biobanks/Live.png"
        alt="Interactive UP Biobanks Network public website"
      >
    </div>

    <div class="case-study__feature-grid">
      <article>
        <span>01</span>
        <h3>Interactive Network</h3>
        <p>
          Visualizes participating UP units and allows visitors to explore
          the biobanking network by institution.
        </p>
      </article>

      <article>
        <span>02</span>
        <h3>Dynamic Information</h3>
        <p>
          Presents registered biobanks, member institutions, project
          collections, and other information through structured content.
        </p>
      </article>

      <article>
        <span>03</span>
        <h3>Responsive Experience</h3>
        <p>
          Built with reusable Vue components and responsive layouts for
          desktop, tablet, and mobile viewing.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="case-study__admin">
  <div class="container">
    <div class="case-study__admin-heading">
      <div class="case-study__section-heading">
        <span>03 / BEHIND THE WEBSITE</span>

        <h2>
          What visitors see is
          <strong>only half of the system.</strong>
        </h2>
      </div>

      <p>
        Behind the public website is a dedicated administrative workspace
        for maintaining content, reviewing updates, and managing information
        displayed across the platform.
      </p>
    </div>

    <div class="case-study__admin-showcase">
      <div class="case-study__admin-image">
        <div class="case-study__visual-label">
          <span>ADMINISTRATOR WORKSPACE</span>
          <strong>Management Dashboard</strong>
        </div>

        <img
          src="/images/projects/up-biobanks/Dashboard.png"
          alt="UP Biobanks administrator dashboard"
        >
      </div>

      <div class="case-study__admin-summary">
        <span>MANAGEMENT PORTAL</span>

        <h3>
          A centralized workspace for website administration.
        </h3>

        <p>
          Administrators can monitor website content, manage records,
          review requests, and work with different content modules from
          a single interface.
        </p>

        <div class="case-study__admin-list">
          <div>
            <span>01</span>
            <p>Homepage and About page content management</p>
          </div>

          <div>
            <span>02</span>
            <p>Biobank registry and member management</p>
          </div>

          <div>
            <span>03</span>
            <p>Activities, inquiries, and registration workflows</p>
          </div>

          <div>
            <span>04</span>
            <p>Publishing status and recent website updates</p>
          </div>
        </div>
      </div>
    </div>

    <div class="case-study__activity">
      <div class="case-study__activity-copy">
        <span>ADMIN IN ACTION</span>

        <h3>
          Track what changed,
          and what still needs attention.
        </h3>

        <p>
          The dashboard provides visibility into recent website activity
          and content states such as published, draft, approved, or needing
          revision.
        </p>
      </div>

      <div class="case-study__activity-image">
        <img
          src="/images/projects/up-biobanks/Activity.png"
          alt="Recent activity and content status inside the UP Biobanks admin dashboard"
        >
      </div>
    </div>
  </div>
</section>

<section class="case-study__workflow">
  <div class="container">
    <div class="case-study__section-heading">
      <span>04 / PUBLISHING WORKFLOW</span>

      <h2>
        From draft
        <strong>to the live website.</strong>
      </h2>

      <p class="case-study__section-copy">
        Content can move through a structured workflow before being
        published to the public-facing platform.
      </p>
    </div>

    <div class="case-study__workflow-track">
      <article>
        <span>01</span>
        <strong>Create</strong>
        <p>
          Administrators prepare or update website content.
        </p>
      </article>

      <div class="case-study__workflow-arrow">→</div>

      <article>
        <span>02</span>
        <strong>Draft</strong>
        <p>
          Changes are saved without immediately affecting the live site.
        </p>
      </article>

      <div class="case-study__workflow-arrow">→</div>

      <article>
        <span>03</span>
        <strong>Review</strong>
        <p>
          Content can be checked and revised before publication.
        </p>
      </article>

      <div class="case-study__workflow-arrow">→</div>

      <article>
        <span>04</span>
        <strong>Publish</strong>
        <p>
          Approved content becomes available on the public website.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="case-study__architecture">
  <div class="container">
    <div class="case-study__section-heading">
      <span>05 / SYSTEM ARCHITECTURE</span>

      <h2>
        Connecting the public experience
        <strong>to the management system.</strong>
      </h2>

      <p class="case-study__section-copy">
        The public website and administrator dashboard communicate through
        REST APIs backed by a Node.js, Express, and MongoDB application layer.
      </p>
    </div>

    <div class="architecture">
      <div class="architecture__top">
        <article class="architecture__node">
          <span>PUBLIC</span>
          <h3>Public Website</h3>
          <p>Vue 3 · Vite</p>
        </article>

        <article class="architecture__node">
          <span>ADMIN</span>
          <h3>Admin Dashboard</h3>
          <p>Vue 3 · Vite</p>
        </article>
      </div>

      <div class="architecture__connector">
        <span></span>
        <strong>REST API / JSON</strong>
        <span></span>
      </div>

      <article class="architecture__node architecture__node--backend">
        <span>APPLICATION LAYER</span>
        <h3>Node.js + Express</h3>
        <p>
          Handles API requests, application logic, authentication,
          and communication with the database.
        </p>
      </article>

      <div class="architecture__vertical-line"></div>

      <article class="architecture__node architecture__node--database">
        <span>DATABASE</span>
        <h3>MongoDB</h3>
        <p>
          Stores structured website content, registry data,
          and administrative records.
        </p>
      </article>
    </div>

    <div class="case-study__tech-grid">
      <article>
        <span>FRONTEND</span>
        <strong>Vue 3 · Vite · JavaScript</strong>
      </article>

      <article>
        <span>BACKEND</span>
        <strong>Node.js · Express · REST APIs</strong>
      </article>

      <article>
        <span>DATA</span>
        <strong>MongoDB</strong>
      </article>

      <article>
        <span>WORKFLOW</span>
        <strong>Git · GitHub · Deployment</strong>
      </article>
    </div>
  </div>
</section>

<section class="case-study__challenges">
  <div class="container">
    <div class="case-study__section-heading">
      <span>06 / CHALLENGES & SOLUTIONS</span>

      <h2>
        Turning growing requirements
        <strong>into a maintainable system.</strong>
      </h2>

      <p class="case-study__section-copy">
        As the platform expanded beyond static pages, the project required
        better content structure, administrative workflows, and a more
        reliable connection between the public website and its data.
      </p>
    </div>

    <div class="case-study__challenge-grid">
      <article>
        <div class="case-study__challenge-number">01</div>

        <span>CHALLENGE</span>

        <h3>Static content became difficult to maintain.</h3>

        <p>
          As more pages, registry records, activities, and member information
          were added, manually maintaining content inside the frontend became
          increasingly difficult to scale.
        </p>

        <div class="case-study__solution">
          <span>SOLUTION</span>

          <p>
            Migrated the frontend to Vue 3 and Vite and connected the
            application to a REST API backed by Express and MongoDB, allowing
            website content to be managed as structured data.
          </p>
        </div>
      </article>

      <article>
        <div class="case-study__challenge-number">02</div>

        <span>CHALLENGE</span>

        <h3>Website updates needed a controlled publishing process.</h3>

        <p>
          Directly changing live content made it difficult to separate work in
          progress from information that was ready for public viewing.
        </p>

        <div class="case-study__solution">
          <span>SOLUTION</span>

          <p>
            Introduced administrative content workflows that support draft,
            review, status tracking, and publishing before changes appear on
            the public website.
          </p>
        </div>
      </article>

      <article>
        <div class="case-study__challenge-number">03</div>

        <span>CHALLENGE</span>

        <h3>Multiple content areas needed one management workspace.</h3>

        <p>
          Biobanks, members, activities, inquiries, registrations, and page
          content each required different administrative actions and states.
        </p>

        <div class="case-study__solution">
          <span>SOLUTION</span>

          <p>
            Built a centralized dashboard that organizes content modules,
            recent activity, requests, status information, and management
            actions within a consistent interface.
          </p>
        </div>
      </article>

      <article>
        <div class="case-study__challenge-number">04</div>

        <span>CHALLENGE</span>

        <h3>Deployment introduced real-world integration issues.</h3>

        <p>
          Moving from local development to a deployed frontend, API, and
          database required troubleshooting routing, connectivity, publishing,
          and environment-specific behavior.
        </p>

        <div class="case-study__solution">
          <span>SOLUTION</span>

          <p>
            Used Git-based deployment workflows and iteratively resolved API,
            database connectivity, routing, and content-publishing issues
            across the deployed application.
          </p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="case-study__outcome">
  <div class="container">
    <div class="case-study__outcome-grid">
      <div>
        <div class="case-study__section-heading">
          <span>07 / OUTCOME</span>

          <h2>
            From a static website
            <strong>to a managed digital platform.</strong>
          </h2>
        </div>

        <p class="case-study__section-copy">
          The project evolved into a system that combines a responsive public
          experience, structured content management, administrative workflows,
          API-driven data, and a dedicated dashboard for maintaining the
          platform.
        </p>
      </div>

      <div class="case-study__outcome-card">
        <span>WHAT THIS PROJECT STRENGTHENED</span>

        <blockquote>
          Building this platform strengthened my ability to connect frontend
          interfaces, backend services, application data, and administrative
          workflows into one maintainable system.
        </blockquote>

        <div class="case-study__outcome-list">
          <div>
            <span>01</span>
            <p>Component-based frontend development</p>
          </div>

          <div>
            <span>02</span>
            <p>REST API and backend integration</p>
          </div>

          <div>
            <span>03</span>
            <p>Database-driven content management</p>
          </div>

          <div>
            <span>04</span>
            <p>Deployment and production troubleshooting</p>
          </div>
        </div>
      </div>
    </div>

    <div class="case-study__closing">
      <RouterLink
        to="/#projects"
        class="case-study__back-link"
      >
        ← Back to Projects
      </RouterLink>

      <div class="case-study__next">
        <span>NEXT PROJECT</span>

        <div>
          <strong>
            English-to-Bikol Partido Translation
          </strong>

          <span>Case study coming next →</span>
        </div>
      </div>
    </div>
  </div>
</section>
  </main>
</template>

<style scoped>
.case-study {
  min-height: 100vh;
  background: var(--bg-dark);
}

/* =========================
   HERO
========================= */

.case-study__hero {
  padding: 110px 0 130px;
  overflow: hidden;
}

.case-study__eyebrow {
  margin-bottom: 34px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.case-study__hero-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 70px;
  align-items: center;
}

.case-study__intro h1 {
  max-width: 680px;
  font-size: var(--heading-xl);
  line-height: var(--leading-tight);
  letter-spacing: -0.05em;
}

.case-study__intro h1 span {
  display: block;
  color: var(--text-secondary);
}

.case-study__intro > p {
  max-width: 600px;
  margin-top: 28px;
  color: var(--text-secondary);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

.case-study__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 30px;
}

.case-study__tags span {
  padding: 7px 10px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-secondary);
  font-size: var(--text-xs);
}

.case-study__live-link {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 34px;
  padding: 0 20px;
  border-radius: 10px;
  background: linear-gradient(
    135deg,
    var(--accent-blue),
    var(--accent-purple)
  );
  color: white;
  font-size: var(--text-sm);
  font-weight: 700;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.case-study__live-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(91, 108, 255, 0.18);
}

/* =========================
   HERO VISUAL
========================= */

.case-study__hero-visual {
  position: relative;
  min-height: 620px;
}

.case-study__public-shot,
.case-study__admin-shot {
  position: absolute;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 20px;
  background: var(--bg-dark-soft);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
}

.case-study__public-shot {
  top: 0;
  right: 0;
  width: 92%;
}

.case-study__admin-shot {
  right: 0;
  bottom: 0;
  width: 72%;
}

.case-study__public-shot img,
.case-study__admin-shot img {
  width: 100%;
  display: block;
}

.case-study__visual-label {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.case-study__visual-label span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__visual-label strong {
  color: var(--text-secondary);
  font-size: var(--text-xs);
  font-weight: 500;
}

/* =========================
   COMMON SECTION HEADINGS
========================= */

.case-study__overview,
.case-study__public,
.case-study__admin,
.case-study__workflow,
.case-study__architecture,
.case-study__challenges,
.case-study__outcome {
  padding: 110px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.case-study__section-heading {
  margin-bottom: 52px;
}

.case-study__section-heading > span {
  display: block;
  margin-bottom: 16px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.case-study__section-heading h2 {
  font-size: var(--heading-lg);
  line-height: var(--leading-tight);
  letter-spacing: -0.04em;
}

.case-study__section-heading h2 strong {
  display: block;
  color: var(--text-secondary);
  font-weight: 700;
}

.case-study__section-copy {
  max-width: 680px;
  margin-top: 22px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

/* =========================
   OVERVIEW
========================= */

.case-study__overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.case-study__overview-grid article {
  padding: 32px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__overview-grid article > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__overview-grid h3 {
  margin-top: 14px;
  font-size: var(--heading-sm);
  line-height: var(--leading-heading);
  letter-spacing: -0.025em;
}

.case-study__overview-grid p {
  margin-top: 16px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.case-study__overview-grid ul {
  display: grid;
  gap: 9px;
  margin-top: 24px;
  padding-left: 18px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

/* =========================
   PUBLIC WEBSITE
========================= */

.case-study__wide-shot {
  overflow: hidden;
  margin-top: 50px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background: var(--bg-dark-soft);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.25);
}

.case-study__wide-shot img {
  width: 100%;
  display: block;
}

.case-study__feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 18px;
}

.case-study__feature-grid article {
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__feature-grid article > span,
.case-study__admin-summary > span,
.case-study__activity-copy > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__feature-grid h3 {
  margin-top: 16px;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.case-study__feature-grid p {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

/* =========================
   ADMIN DASHBOARD
========================= */

.case-study__admin-heading {
  display: grid;
  grid-template-columns: 1fr 0.7fr;
  align-items: end;
  gap: 70px;
}

.case-study__admin-heading > p {
  margin-bottom: 52px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.case-study__admin-showcase {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 18px;
}

.case-study__admin-image {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: var(--bg-dark-soft);
}

.case-study__admin-image img {
  width: 100%;
  display: block;
}

.case-study__admin-summary {
  padding: 32px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__admin-summary h3 {
  margin-top: 16px;
  font-size: var(--heading-sm);
  line-height: var(--leading-heading);
  letter-spacing: -0.03em;
}

.case-study__admin-summary > p {
  margin-top: 18px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.case-study__admin-list {
  display: grid;
  gap: 16px;
  margin-top: 30px;
}

.case-study__admin-list > div {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 10px;
}

.case-study__admin-list span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
}

.case-study__admin-list p {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

/* =========================
   ACTIVITY MANAGEMENT
========================= */

.case-study__activity {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 18px;
  margin-top: 18px;
}

.case-study__activity-copy {
  padding: 32px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__activity-copy h3 {
  margin-top: 16px;
  font-size: var(--heading-sm);
  line-height: var(--leading-heading);
  letter-spacing: -0.03em;
}

.case-study__activity-copy p {
  margin-top: 18px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.case-study__activity-image {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: var(--bg-dark-soft);
}

.case-study__activity-image img {
  width: 100%;
  display: block;
}

/* =========================
   PUBLISHING WORKFLOW
========================= */

.case-study__workflow-track {
  display: grid;
  grid-template-columns:
    1fr auto
    1fr auto
    1fr auto
    1fr;
  align-items: stretch;
  gap: 14px;
  margin-top: 52px;
}

.case-study__workflow-track article {
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__workflow-track article > span {
  display: block;
  margin-bottom: 24px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__workflow-track strong {
  display: block;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.case-study__workflow-track p {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.case-study__workflow-arrow {
  align-self: center;
  color: var(--text-secondary);
  font-size: var(--text-lg);
}

/* =========================
   ARCHITECTURE
========================= */

.architecture {
  max-width: 900px;
  margin: 56px auto 0;
}

.architecture__top {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.architecture__node {
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
  text-align: center;
}

.architecture__node > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.architecture__node h3 {
  margin-top: 10px;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.architecture__node p {
  margin-top: 10px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

.architecture__connector {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 14px;
  margin: 24px 0;
}

.architecture__connector span {
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
}

.architecture__connector strong {
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 999px;
  color: var(--text-secondary);
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
}

.architecture__node--backend,
.architecture__node--database {
  max-width: 520px;
  margin-inline: auto;
}

.architecture__vertical-line {
  width: 1px;
  height: 30px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.12);
}

.case-study__tech-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 42px;
}

.case-study__tech-grid article {
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.02);
}

.case-study__tech-grid span {
  display: block;
  margin-bottom: 10px;
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__tech-grid strong {
  font-size: var(--text-sm);
  line-height: var(--leading-heading);
}

/* =========================
   CHALLENGES
========================= */

.case-study__challenge-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-top: 54px;
}

.case-study__challenge-grid > article {
  position: relative;
  padding: 34px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
}

.case-study__challenge-number {
  position: absolute;
  top: 26px;
  right: 28px;
  color: rgba(255, 255, 255, 0.12);
  font-size: var(--heading-sm);
  font-weight: 800;
}

.case-study__challenge-grid article > span,
.case-study__solution > span,
.case-study__outcome-card > span,
.case-study__next > span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.case-study__challenge-grid h3 {
  max-width: 440px;
  margin-top: 16px;
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
  letter-spacing: -0.025em;
}

.case-study__challenge-grid article > p {
  margin-top: 16px;
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
}

.case-study__solution {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.case-study__solution p {
  margin-top: 10px;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

/* =========================
   OUTCOME
========================= */

.case-study__outcome-grid {
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 70px;
  align-items: start;
}

.case-study__outcome-card {
  padding: 34px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  background: linear-gradient(
    145deg,
    rgba(91, 108, 255, 0.08),
    rgba(139, 92, 246, 0.035)
  );
}

.case-study__outcome-card blockquote {
  margin-top: 18px;
  color: var(--text-primary);
  font-size: var(--text-lg);
  line-height: var(--leading-body);
  letter-spacing: -0.015em;
}

.case-study__outcome-list {
  display: grid;
  gap: 14px;
  margin-top: 30px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.case-study__outcome-list > div {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 10px;
}

.case-study__outcome-list span {
  color: var(--accent-blue);
  font-size: var(--text-xs);
  font-weight: 700;
}

.case-study__outcome-list p {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  line-height: var(--leading-body);
}

/* =========================
   CLOSING
========================= */

.case-study__closing {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  margin-top: 100px;
  padding-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.case-study__back-link {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.case-study__back-link:hover {
  color: var(--text-primary);
  transform: translateX(-3px);
}

.case-study__next {
  text-align: right;
}

.case-study__next > div {
  display: grid;
  gap: 6px;
  margin-top: 12px;
}

.case-study__next strong {
  font-size: var(--text-lg);
  line-height: var(--leading-heading);
}

.case-study__next div > span {
  color: var(--text-secondary);
  font-size: var(--text-sm);
}

/* =========================
   CASE STUDY MOTION SYSTEM
========================= */

.case-study {
  position: relative;
  overflow: clip;
}


/* =========================
   HERO AMBIENT GLOW
========================= */

.case-study__hero {
  position: relative;
}

.case-study__hero::before {
  content: "";
  position: absolute;

  width: 650px;
  height: 650px;

  top: -280px;
  right: -250px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgba(91, 108, 255, 0.16),
    rgba(139, 92, 246, 0.05) 40%,
    transparent 68%
  );

  pointer-events: none;

  animation:
    caseAmbientGlow
    9s
    ease-in-out
    infinite
    alternate;
}

@keyframes caseAmbientGlow {
  from {
    opacity: 0.65;

    transform:
      translate3d(0, 0, 0)
      scale(1);
  }

  to {
    opacity: 1;

    transform:
      translate3d(
        -35px,
        30px,
        0
      )
      scale(1.08);
  }
}


/* =========================
   HERO ENTRANCE
========================= */

.case-study__eyebrow {
  opacity: 0;

  animation:
    caseHeroReveal
    0.7s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.05s
    forwards;
}

.case-study__intro h1 {
  opacity: 0;

  clip-path:
    inset(0 0 100% 0);

  transform:
    translateY(32px);

  animation:
    caseTitleReveal
    1s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.12s
    forwards;
}

.case-study__intro > p {
  opacity: 0;

  animation:
    caseHeroReveal
    0.8s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.3s
    forwards;
}

.case-study__tags {
  opacity: 0;

  animation:
    caseHeroReveal
    0.8s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.4s
    forwards;
}

.case-study__live-link {
  position: relative;
  overflow: hidden;

  opacity: 0;

  animation:
    caseHeroReveal
    0.8s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.5s
    forwards;
}

@keyframes caseHeroReveal {
  from {
    opacity: 0;

    transform:
      translate3d(
        0,
        24px,
        0
      );

    filter: blur(4px);
  }

  to {
    opacity: 1;

    transform:
      translate3d(
        0,
        0,
        0
      );

    filter: blur(0);
  }
}

@keyframes caseTitleReveal {
  from {
    opacity: 0;

    clip-path:
      inset(0 0 100% 0);

    transform:
      translateY(32px);
  }

  to {
    opacity: 1;

    clip-path:
      inset(0 0 0 0);

    transform:
      translateY(0);
  }
}


/* =========================
   HERO SCREENSHOTS
========================= */

.case-study__hero-visual {
  perspective: 1200px;
}

.case-study__public-shot {
  opacity: 0;

  transform:
    translate3d(
      45px,
      25px,
      0
    )
    rotate(1deg)
    scale(0.97);

  animation:
    publicShotReveal
    1s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.25s
    forwards;
}

.case-study__admin-shot {
  opacity: 0;

  transform:
    translate3d(
      35px,
      40px,
      0
    )
    scale(0.95);

  animation:
    adminShotReveal
    1s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.48s
    forwards;
}

@keyframes publicShotReveal {
  to {
    opacity: 1;

    transform:
      translate3d(
        0,
        0,
        0
      )
      rotate(0)
      scale(1);
  }
}

@keyframes adminShotReveal {
  to {
    opacity: 1;

    transform:
      translate3d(
        0,
        0,
        0
      )
      scale(1);
  }
}


/* =========================
   SCREENSHOT INTERACTION
========================= */

.case-study__public-shot,
.case-study__admin-shot {
  transition:
    transform 0.4s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.case-study__public-shot:hover {
  transform:
    translateY(-5px)
    rotate(-0.5deg);

  border-color:
    rgba(143, 160, 255, 0.25);

  box-shadow:
    0 38px 95px
    rgba(0, 0, 0, 0.42);
}

.case-study__admin-shot:hover {
  transform:
    translateY(-5px)
    translateX(-4px);

  border-color:
    rgba(143, 160, 255, 0.25);

  box-shadow:
    0 32px 85px
    rgba(0, 0, 0, 0.42);
}

.case-study__public-shot img,
.case-study__admin-shot img {
  transition:
    transform 0.5s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    );
}

.case-study__public-shot:hover img,
.case-study__admin-shot:hover img {
  transform: scale(1.02);
}


/* =========================
   LIVE WEBSITE LIGHT SWEEP
========================= */

.case-study__live-link::before {
  content: "";

  position: absolute;

  top: -60%;
  left: -80%;

  width: 45%;
  height: 220%;

  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.25),
    transparent
  );

  transform: rotate(20deg);

  transition:
    left 0.6s ease;

  pointer-events: none;
}

.case-study__live-link:hover::before {
  left: 140%;
}


/* =========================
   GLOBAL SCROLL REVEAL
========================= */

.case-reveal {
  --reveal-delay: 0ms;

  opacity: 0;

  transform:
    translate3d(
      0,
      34px,
      0
    );

  filter: blur(5px);

  transition:
    opacity
      0.8s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      )
      var(--reveal-delay),

    transform
      0.85s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      )
      var(--reveal-delay),

    filter
      0.8s
      ease
      var(--reveal-delay);
}

.case-reveal.is-visible {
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
   SECTION HEADING REVEAL
========================= */

.case-study__section-heading.case-reveal {
  transform:
    translate3d(
      -24px,
      28px,
      0
    );
}

.case-study__section-heading.case-reveal.is-visible {
  transform:
    translate3d(
      0,
      0,
      0
    );
}


/* =========================
   INTERACTIVE CARDS
========================= */

.case-study__overview-grid article,
.case-study__feature-grid article,
.case-study__admin-summary,
.case-study__activity-copy,
.case-study__workflow-track article,
.architecture__node,
.case-study__tech-grid article,
.case-study__challenge-grid > article,
.case-study__outcome-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  transition:
    transform 0.3s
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

.case-study__overview-grid article::before,
.case-study__feature-grid article::before,
.case-study__admin-summary::before,
.case-study__activity-copy::before,
.case-study__workflow-track article::before,
.architecture__node::before,
.case-study__tech-grid article::before,
.case-study__challenge-grid > article::before,
.case-study__outcome-card::before {
  content: "";

  position: absolute;
  inset: 0;

  z-index: -1;

  background: radial-gradient(
    circle at 20% 0%,
    rgba(91, 108, 255, 0.09),
    transparent 58%
  );

  opacity: 0;

  transition:
    opacity 0.3s ease;

  pointer-events: none;
}

.case-study__overview-grid article:hover,
.case-study__feature-grid article:hover,
.case-study__admin-summary:hover,
.case-study__activity-copy:hover,
.case-study__workflow-track article:hover,
.architecture__node:hover,
.case-study__tech-grid article:hover,
.case-study__challenge-grid > article:hover,
.case-study__outcome-card:hover {
  transform:
    translateY(-5px);

  border-color:
    rgba(143, 160, 255, 0.21);

  box-shadow:
    0 24px 65px
    rgba(0, 0, 0, 0.18);
}

.case-study__overview-grid article:hover::before,
.case-study__feature-grid article:hover::before,
.case-study__admin-summary:hover::before,
.case-study__activity-copy:hover::before,
.case-study__workflow-track article:hover::before,
.architecture__node:hover::before,
.case-study__tech-grid article:hover::before,
.case-study__challenge-grid > article:hover::before,
.case-study__outcome-card:hover::before {
  opacity: 1;
}


/* =========================
   LARGE SCREENSHOT REVEAL
========================= */

.case-study__wide-shot,
.case-study__admin-image,
.case-study__activity-image {
  transition:
    transform 0.4s
      cubic-bezier(
        0.22,
        1,
        0.36,
        1
      ),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.case-study__wide-shot:hover,
.case-study__admin-image:hover,
.case-study__activity-image:hover {
  transform:
    translateY(-5px);

  border-color:
    rgba(143, 160, 255, 0.22);

  box-shadow:
    0 34px 90px
    rgba(0, 0, 0, 0.28);
}

.case-study__wide-shot img,
.case-study__admin-image img,
.case-study__activity-image img {
  transition:
    transform 0.55s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    );
}

.case-study__wide-shot:hover img,
.case-study__admin-image:hover img,
.case-study__activity-image:hover img {
  transform: scale(1.018);
}


/* =========================
   WORKFLOW STORY
========================= */

.case-study__workflow-arrow.case-reveal {
  transform:
    translateX(-10px)
    scale(0.8);
}

.case-study__workflow-arrow.case-reveal.is-visible {
  transform:
    translateX(0)
    scale(1);
}


/* =========================
   ARCHITECTURE ANIMATION
========================= */

.architecture__connector.case-reveal span {
  transform:
    scaleX(0);

  transform-origin: center;

  transition:
    transform 0.7s
    cubic-bezier(
      0.22,
      1,
      0.36,
      1
    )
    0.15s;
}

.architecture__connector.case-reveal.is-visible span {
  transform:
    scaleX(1);
}

.architecture__connector.case-reveal strong {
  opacity: 0;

  transform:
    scale(0.9);

  transition:
    opacity 0.45s ease 0.35s,
    transform 0.55s
      cubic-bezier(
        0.34,
        1.56,
        0.64,
        1
      )
      0.35s;
}

.architecture__connector.case-reveal.is-visible strong {
  opacity: 1;

  transform:
    scale(1);
}

.architecture__vertical-line.case-reveal {
  opacity: 1;

  transform:
    scaleY(0);

  transform-origin: top;

  filter: none;
}

.architecture__vertical-line.case-reveal.is-visible {
  transform:
    scaleY(1);
}


/* =========================
   CHALLENGE NUMBERS
========================= */

.case-study__challenge-number {
  transition:
    color 0.3s ease,
    transform 0.3s ease;
}

.case-study__challenge-grid
> article:hover
.case-study__challenge-number {
  color:
    rgba(143, 160, 255, 0.22);

  transform:
    translateY(-3px);
}


/* =========================
   OUTCOME FINALE
========================= */

.case-study__outcome-card {
  background: linear-gradient(
    145deg,
    rgba(91, 108, 255, 0.08),
    rgba(139, 92, 246, 0.035),
    rgba(91, 108, 255, 0.06)
  );

  background-size:
    180% 180%;

  animation:
    outcomeGradient
    8s
    ease-in-out
    infinite
    alternate;
}

@keyframes outcomeGradient {
  from {
    background-position:
      0% 50%;
  }

  to {
    background-position:
      100% 50%;
  }
}


/* =========================
   CLOSING
========================= */

.case-study__back-link,
.case-study__next {
  transition:
    color 0.25s ease,
    transform 0.25s ease;
}

.case-study__next:hover {
  transform:
    translateX(4px);
}

/* =========================
   TABLET
========================= */

@media (max-width: 1000px) {
  .case-study__hero-grid {
    grid-template-columns: 1fr;
  }

  .case-study__hero-visual {
    min-height: 660px;
  }
}

@media (max-width: 900px) {
  .case-study__feature-grid {
    grid-template-columns: 1fr;
  }

  .case-study__admin-heading,
  .case-study__admin-showcase,
  .case-study__activity {
    grid-template-columns: 1fr;
  }

  .case-study__admin-heading {
    gap: 0;
  }

  .case-study__admin-heading > p {
    margin-bottom: 50px;
  }

  .case-study__workflow-track {
    grid-template-columns: 1fr;
  }

  .case-study__workflow-arrow {
  justify-self: center;
}

.case-study__workflow-arrow.case-reveal {
  transform:
    rotate(90deg)
    translateX(-8px)
    scale(0.85);
}

.case-study__workflow-arrow.case-reveal.is-visible {
  transform:
    rotate(90deg)
    translateX(0)
    scale(1);
}

  .case-study__tech-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .case-study__challenge-grid,
  .case-study__outcome-grid {
    grid-template-columns: 1fr;
  }

  .case-study__closing {
    align-items: flex-start;
    flex-direction: column;
  }

  .case-study__next {
    text-align: left;
  }
}

/* =========================
   MOBILE
========================= */

@media (max-width: 700px) {
  .case-study__hero {
    padding: 56px 0 64px;
  }

  .case-study__eyebrow {
    margin-bottom: 20px;
    letter-spacing: 0.1em;
  }

  .case-study__hero-grid {
    gap: 40px;
  }

  .case-study__intro h1 {
    max-width: 340px;
    letter-spacing: -0.035em;
  }

  .case-study__intro > p {
    max-width: 340px;
    margin-top: 20px;
    font-size: var(--text-base);
    line-height: var(--leading-body);
  }

  .case-study__tags {
    margin-top: 24px;
  }

  .case-study__live-link {
    min-height: 46px;
    margin-top: 26px;
    padding: 0 18px;
  }

  .case-study__hero-visual {
    min-height: auto;
    display: grid;
    gap: 14px;
  }

  .case-study__public-shot,
  .case-study__admin-shot {
    position: relative;
    width: 100%;
    inset: auto;
    border-radius: 16px;
  }

  .case-study__overview,
  .case-study__public,
  .case-study__admin,
  .case-study__workflow,
  .case-study__architecture,
  .case-study__challenges,
  .case-study__outcome {
    padding: 64px 0;
  }

  .case-study__section-heading {
    margin-bottom: 36px;
  }

  .case-study__section-heading > span {
    margin-bottom: 12px;
    letter-spacing: 0.1em;
  }

  .case-study__section-heading h2 {
    max-width: 340px;
    letter-spacing: -0.035em;
  }

  .case-study__section-copy {
    max-width: 340px;
    margin-top: 18px;
    font-size: var(--text-base);
    line-height: var(--leading-body);
  }

  .case-study__overview-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .case-study__overview-grid article {
    padding: 22px;
  }

  .case-study__wide-shot {
    margin-top: 32px;
    border-radius: 16px;
  }

  .case-study__feature-grid {
    gap: 12px;
    margin-top: 12px;
  }

  .case-study__feature-grid article,
  .case-study__admin-summary,
  .case-study__activity-copy {
    padding: 22px;
  }

  .case-study__admin-heading > p {
    margin-bottom: 32px;
    font-size: var(--text-base);
    line-height: var(--leading-body);
  }

  .case-study__admin-showcase,
  .case-study__activity {
    gap: 12px;
  }

  .case-study__workflow-track {
    gap: 10px;
    margin-top: 36px;
  }

  .case-study__workflow-track article {
    padding: 22px;
  }

  .case-study__workflow-track article > span {
    margin-bottom: 16px;
  }

  .architecture {
    margin-top: 36px;
  }

  .architecture__top {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .architecture__node {
    padding: 22px;
  }

  .case-study__tech-grid {
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 30px;
  }

  .case-study__challenge-grid {
    gap: 12px;
    margin-top: 36px;
  }

  .case-study__challenge-grid > article,
  .case-study__outcome-card {
    padding: 24px;
  }

  .case-study__challenge-number {
    top: 20px;
    right: 22px;
  }

  .case-study__outcome-grid {
    gap: 36px;
  }

  .case-study__closing {
    margin-top: 60px;
    padding-top: 30px;
  }

  .case-study__hero::before {
  width: 360px;
  height: 360px;

  top: -180px;
  right: -200px;
}

.case-study__public-shot:hover,
.case-study__admin-shot:hover,
.case-study__wide-shot:hover,
.case-study__admin-image:hover,
.case-study__activity-image:hover,
.case-study__overview-grid article:hover,
.case-study__feature-grid article:hover,
.case-study__admin-summary:hover,
.case-study__activity-copy:hover,
.case-study__workflow-track article:hover,
.architecture__node:hover,
.case-study__tech-grid article:hover,
.case-study__challenge-grid > article:hover,
.case-study__outcome-card:hover {
  transform: none;
}

.case-reveal,
.case-study__section-heading.case-reveal {
  transform:
    translateY(22px);

  filter: none;
}

.case-reveal.is-visible,
.case-study__section-heading.case-reveal.is-visible {
  transform:
    translateY(0);
}
}

/* =========================
   SMALL MOBILE
========================= */

@media (max-width: 420px) {
  .case-study__visual-label {
    padding: 10px 12px;
  }

  .case-study__overview-grid article,
  .case-study__feature-grid article,
  .case-study__admin-summary,
  .case-study__activity-copy,
  .case-study__workflow-track article,
  .architecture__node,
  .case-study__challenge-grid > article,
  .case-study__outcome-card {
    border-radius: 14px;
  }

  .case-study__tags {
    gap: 6px;
  }

  .case-study__tags span {
    padding: 6px 8px;
  }
}

@media (
  prefers-reduced-motion: reduce
) {
  .case-study__hero::before,
  .case-study__outcome-card {
    animation: none;
  }

  .case-study__eyebrow,
  .case-study__intro h1,
  .case-study__intro > p,
  .case-study__tags,
  .case-study__live-link,
  .case-study__public-shot,
  .case-study__admin-shot,
  .case-reveal {
    opacity: 1;

    transform: none;

    clip-path: none;

    filter: none;

    animation: none;

    transition: none;
  }

  .architecture__connector span,
  .architecture__vertical-line {
    transform: none;
  }

  .architecture__connector strong {
    opacity: 1;
    transform: none;
  }
}
</style>