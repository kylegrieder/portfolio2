<script setup lang="ts">
import Portrait from "../components/Portrait.vue";
</script>
<template>
  <div>
    <section class="hero">
      <div class="intro">
        <p class="label">Engineering Manager</p>
        <h1>Kyle<br />Grieder<span>.</span></h1>
        <p>
          I founded and lead a team of seven engineers at Arivo. We build the
          software behind a $650M+ auto loan portfolio.
        </p>
        <a class="action" href="#work">Explore my work <span>↓</span></a>
      </div>
      <Portrait />
    </section>
    <router-link id="work" class="feature" to="/case-studies">
      <div>
        <p class="label">01 / Case study</p>
        <h2>Loan risk<br />calculation engine</h2>
        <span class="action">Read case study ↗</span>
      </div>
      <div class="chart">
        <h3>Decision time</h3>
        <div class="plot">
          <div>Before</div>
          <div><i></i>~60 min</div>
          <div>After</div>
          <div><i></i>~11 min</div>
        </div>
      </div>
    </router-link>
    <router-link to="/leadership" class="story">
      <div>
        <p class="label">02 / Leadership</p>
        <h2>Building COFI</h2>
        <p>
          I started the team that handles auto loan origination and funding at
          Arivo Acceptance. Here’s how we grew to seven engineers and how I
          measure our progress.
        </p>
        <span class="action">Explore leadership ↗</span>
      </div>
      <div class="metric">
        <strong>+69%</strong>Tickets delivered per engineer-month<br />6.8 → 11.5
      </div>
    </router-link>
    <router-link to="/projects" class="story">
      <div>
        <p class="label">03 / Projects</p>
        <h2>Outside Arivo</h2>
        <p>
          From contributing to Homarr to bringing Dracula Pro to JetBrains, I
          build tools for other developers and games for fun.
        </p>
        <span class="action">See all projects ↗</span>
      </div>
      <img
        loading="lazy"
        src="../assets/images/jetbrains_theme_screenshots/ts_blade.webp"
        alt="Dracula Pro theme for TypeScript in JetBrains"
      />
    </router-link>
    <section class="story">
      <div>
        <p class="label">04 / About me</p>
        <h2>Based in Lehi, Utah</h2>
        <p>
          I’ve spent eight years in software, four of them leading teams. At
          Arivo, I’m responsible for architecture and delivery across our
          lending applications.
        </p>
        <p>
          I’m open to remote opportunities or roles in Los Angeles and Orange
          County.
        </p>
      </div>
      <div class="photos">
        <img
          loading="lazy"
          src="../assets/images/kyle.grieder_angels_game.webp"
          alt="Kyle at an Angels game"
        /><img
          loading="lazy"
          src="../assets/images/kyle.grieder_beard.webp"
          alt="Kyle with a beard"
        />
      </div>
    </section>
  </div>
</template>
