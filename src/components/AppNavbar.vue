<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header class="navbar">
    <div class="container navbar__inner">
      <RouterLink
        :to="{ path: '/', hash: '#home' }"
        class="navbar__brand"
        @click="closeMenu"
      >
        <span class="navbar__logo">
          AR
        </span>

        <span class="navbar__name">
          ANGEL RAÑOLA
        </span>
      </RouterLink>

      <nav class="navbar__links">
        <RouterLink
          :to="{ path: '/', hash: '#home' }"
        >
          Home
        </RouterLink>

        <RouterLink
          :to="{ path: '/', hash: '#projects' }"
        >
          Projects
        </RouterLink>

        <RouterLink
          :to="{ path: '/', hash: '#about' }"
        >
          About
        </RouterLink>

        <RouterLink
          :to="{ path: '/', hash: '#skills' }"
        >
          Skills
        </RouterLink>

        <RouterLink
          :to="{ path: '/', hash: '#experience' }"
        >
          Experience
        </RouterLink>

        <RouterLink
          :to="{ path: '/', hash: '#contact' }"
        >
          Contact
        </RouterLink>
      </nav>

      <button
        class="navbar__toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span
          :class="[
            'navbar__toggle-line',
            {
              'navbar__toggle-line--top': isMenuOpen
            }
          ]"
        ></span>

        <span
          :class="[
            'navbar__toggle-line',
            {
              'navbar__toggle-line--bottom': isMenuOpen
            }
          ]"
        ></span>
      </button>

      <Transition name="mobile-menu">
        <nav
          v-if="isMenuOpen"
          class="navbar__mobile"
        >
          <RouterLink
            :to="{ path: '/', hash: '#home' }"
            @click="closeMenu"
          >
            Home
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#projects' }"
            @click="closeMenu"
          >
            Projects
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#about' }"
            @click="closeMenu"
          >
            About
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#skills' }"
            @click="closeMenu"
          >
            Skills
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#experience' }"
            @click="closeMenu"
          >
            Experience
          </RouterLink>

          <RouterLink
            :to="{ path: '/', hash: '#contact' }"
            @click="closeMenu"
          >
            Contact
          </RouterLink>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--border-dark);
  background: rgba(7, 11, 20, 0.85);
  backdrop-filter: blur(16px);
}

.navbar__inner {
  position: relative;
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.navbar__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.navbar__logo {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;
  font-size: var(--text-sm);
  font-weight: 700;
  letter-spacing: 0.04em;
}

.navbar__name {
  font-size: var(--text-sm);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.navbar__links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.navbar__links a {
  position: relative;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.navbar__links a:hover {
  color: var(--text-primary);
  transform: translateY(-1px);
}

.navbar__links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--accent-blue),
    var(--accent-purple)
  );
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s ease;
}

.navbar__links a:hover::after {
  transform: scaleX(1);
}

.navbar__toggle {
  width: 42px;
  height: 42px;
  display: none;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 7px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
}

.navbar__toggle-line {
  width: 20px;
  height: 2px;
  border-radius: 999px;
  background: var(--text-primary);
  transition:
    transform 0.25s ease,
    width 0.25s ease;
}

.navbar__toggle-line--top {
  transform:
    translateY(4px)
    rotate(45deg);
}

.navbar__toggle-line--bottom {
  transform:
    translateY(-4px)
    rotate(-45deg);
}

/* =========================
   COMPACT MOBILE MENU
========================= */

.navbar__mobile {
  position: absolute;
  top: 100%;
  right: 0;

  width: 170px;
  padding: 6px 0;

  border-left: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  background: rgba(7, 11, 20, 0.98);

  box-shadow:
    -12px 18px 40px rgba(0, 0, 0, 0.28);

  backdrop-filter: blur(16px);
}

.navbar__mobile a {
  display: block;
  width: 100%;
  padding: 11px 18px;

  color: var(--text-secondary);

  font-size: var(--text-sm);
  font-weight: 600;
  text-align: left;

  background: transparent;

  transition:
    color 0.2s ease,
    padding-left 0.2s ease;
}

.navbar__mobile a:hover {
  padding-left: 22px;
  color: var(--text-primary);
  background: transparent;
}

.navbar__mobile a.router-link-active {
  color: var(--accent-blue);
  background: transparent;
}

/* =========================
   MENU TRANSITION
========================= */

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateX(8px);
}

/* =========================
   TABLET / MOBILE
========================= */

@media (max-width: 850px) {
  .navbar__inner {
    min-height: 64px;
  }

  .navbar__links {
    display: none;
  }

  .navbar__toggle {
    display: flex;
  }
}

/* =========================
   SMALL MOBILE
========================= */

@media (max-width: 480px) {
  .navbar__name {
    font-size: var(--text-sm);
    letter-spacing: 0.06em;
  }

  .navbar__logo {
    width: 34px;
    height: 34px;
    font-size: var(--text-xs);
  }

  .navbar__mobile {
    width: 155px;
  }

  .navbar__mobile a {
    padding: 10px 16px;
  }

  .navbar__mobile a:hover {
    padding-left: 19px;
  }
}
</style>