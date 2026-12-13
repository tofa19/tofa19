<!-- Every component ships in a light and a dark version and follows the visitor's GitHub theme. -->

<!-- ═══════════════════════════════ HERO ═══════════════════════════════ -->
<div align="center">

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" /><img src="./assets/hero-light.svg" width="100%" alt="Toufique Ahamed: full-stack engineer. Building IINONE, shipped GRS Learning and Certificate." /></picture>

<a href="mailto:toufiqueahamed12@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-email-dark.svg" /><img src="./assets/btn-email-light.svg" height="50" alt="Email toufiqueahamed12@gmail.com" /></picture></a>
<a href="https://www.linkedin.com/in/toufique-ahamed-71402a312"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-linkedin-dark.svg" /><img src="./assets/btn-linkedin-light.svg" height="50" alt="Connect on LinkedIn" /></picture></a>
<a href="https://github.com/tofa19?tab=repositories"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-github-dark.svg" /><img src="./assets/btn-github-light.svg" height="50" alt="Browse my repositories" /></picture></a>

<img src="https://komarev.com/ghpvc/?username=tofa19&color=8b5cf6&style=flat-square&label=profile+visits" alt="Profile visits" />

</div>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ 01 · NOW SHIPPING ═══════════════════════════════ -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/h-now-dark.svg" /><img src="./assets/h-now-light.svg" width="100%" alt="01. Now shipping: what I am building right now" /></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-iinone-dark.svg" /><img src="./assets/card-iinone-light.svg" width="100%" alt="IINONE: certification-body CRM, in active development" /></picture>

<p>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-grs-dark.svg" /><img src="./assets/card-grs-light.svg" width="49.4%" alt="GRS Learning: full course-selling platform, shipped" /></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-certificate-dark.svg" /><img src="./assets/card-certificate-light.svg" width="49.4%" alt="Certificate: certificate management platform, shipped" /></picture>
</p>

<details>
<summary><b>🛡️ IINONE: how it's built</b></summary>
<br />

```text
iinone/
├── apps/web        Next.js 16 App Router · server actions · zero direct DB access
├── apps/api        NestJS · Prisma schema & migrations · session guard on every route
└── packages/core   pure domain logic: workflow · manday engine · invoicing · booking · forms
```

| | |
| --- | --- |
| 🏢 **Multi-tenant** | Every query is confined to one certification body. A foreign id returns 404 |
| 📐 **Manday engine** | IAF rules turn client scope into audit days |
| ⚖️ **Impartiality** | ISO 17021-1 checks run on every workflow transition |
| 💳 **Money flow** | Proposals → fees → invoices → pay links → subscriptions |
| 🗓️ **Client side** | Portal, public booking pages, email and PDF generation |

</details>

<details>
<summary><b>🎓 GRS Learning: how it's built</b></summary>
<br />

| | |
| --- | --- |
| 🗃️ **Data** | 40-model PostgreSQL schema with Prisma. Money is stored as integer cents |
| 🔐 **Auth** | JWT with rotating refresh tokens, argon2id and RBAC |
| 💳 **Payments** | Stripe and PayPal checkout with idempotent webhook fulfilment |
| 🎬 **Video** | Cloudflare Stream uploads and signed playback |
| 🐂 **Jobs** | Redis and BullMQ, plus Resend email and Twilio SMS |
| 🧾 **Contracts** | Zod schemas shared by the API and the web app in a Turborepo |

</details>

<details>
<summary><b>📜 Certificate: how it's built</b></summary>
<br />

- 🏷️ Certificate issuing and lifecycle management
- 🖨️ Generated, print-ready certificate documents
- 🔎 Searchable records for verification

</details>

<p align="center"><sub>🔒 These are private team and client projects. Ask me for a live walkthrough.</sub></p>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ 02 · JOURNEY ═══════════════════════════════ -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/h-journey-dark.svg" /><img src="./assets/h-journey-light.svg" width="100%" alt="02. The journey: from first commit to production" /></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/journey-dark.svg" /><img src="./assets/journey-light.svg" width="100%" alt="Timeline: Foundations → Exploration → Low level → GRS Learning → Certificate → IINONE (now)" /></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ 03 · STACK ═══════════════════════════════ -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/h-stack-dark.svg" /><img src="./assets/h-stack-light.svg" width="100%" alt="03. Tech arsenal: the tools I ship with" /></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/tech-marquee-dark.svg" /><img src="./assets/tech-marquee-light.svg" width="100%" alt="TypeScript, Next.js, React, NestJS, PostgreSQL, Prisma, Redis, Tailwind CSS, Docker, Zod, Python, C++, C, Java, BullMQ, Stripe, Turborepo, pnpm, Arduino, Jupyter" /></picture>

<p align="center"><sub>👇 Tap any icon to open its docs</sub></p>

<p align="center">
<a href="https://www.typescriptlang.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=ts&theme=dark" /><img src="https://skillicons.dev/icons?i=ts&theme=light" width="52" alt="TypeScript" /></picture></a>
<a href="https://nextjs.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs&theme=dark" /><img src="https://skillicons.dev/icons?i=nextjs&theme=light" width="52" alt="Next.js" /></picture></a>
<a href="https://react.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=react&theme=dark" /><img src="https://skillicons.dev/icons?i=react&theme=light" width="52" alt="React" /></picture></a>
<a href="https://nestjs.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nestjs&theme=dark" /><img src="https://skillicons.dev/icons?i=nestjs&theme=light" width="52" alt="NestJS" /></picture></a>
<a href="https://nodejs.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nodejs&theme=dark" /><img src="https://skillicons.dev/icons?i=nodejs&theme=light" width="52" alt="Node.js" /></picture></a>
<a href="https://www.postgresql.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=postgres&theme=dark" /><img src="https://skillicons.dev/icons?i=postgres&theme=light" width="52" alt="PostgreSQL" /></picture></a>
<a href="https://www.prisma.io"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=prisma&theme=dark" /><img src="https://skillicons.dev/icons?i=prisma&theme=light" width="52" alt="Prisma" /></picture></a>
<a href="https://redis.io"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=redis&theme=dark" /><img src="https://skillicons.dev/icons?i=redis&theme=light" width="52" alt="Redis" /></picture></a>
<a href="https://tailwindcss.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=tailwind&theme=dark" /><img src="https://skillicons.dev/icons?i=tailwind&theme=light" width="52" alt="Tailwind CSS" /></picture></a>
<a href="https://www.docker.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=docker&theme=dark" /><img src="https://skillicons.dev/icons?i=docker&theme=light" width="52" alt="Docker" /></picture></a>
<a href="https://www.python.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python&theme=dark" /><img src="https://skillicons.dev/icons?i=python&theme=light" width="52" alt="Python" /></picture></a>
<a href="https://isocpp.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=cpp&theme=dark" /><img src="https://skillicons.dev/icons?i=cpp&theme=light" width="52" alt="C++" /></picture></a>
<a href="https://dev.java"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java&theme=dark" /><img src="https://skillicons.dev/icons?i=java&theme=light" width="52" alt="Java" /></picture></a>
<a href="https://www.arduino.cc"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=arduino&theme=dark" /><img src="https://skillicons.dev/icons?i=arduino&theme=light" width="52" alt="Arduino" /></picture></a>
<a href="https://git-scm.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=git&theme=dark" /><img src="https://skillicons.dev/icons?i=git&theme=light" width="52" alt="Git" /></picture></a>
</p>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ 04 · LAB ═══════════════════════════════ -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/h-lab-dark.svg" /><img src="./assets/h-lab-light.svg" width="100%" alt="04. Open-source lab: public experiments and side quests" /></picture>

<p align="center"><sub>👇 Every card is clickable</sub></p>

<p align="center">
<a href="https://github.com/tofa19/miniCompiler"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-compiler-dark.svg" /><img src="./assets/lab-compiler-light.svg" width="32.6%" alt="MiniLang Compiler" /></picture></a>
<a href="https://github.com/tofa19/ethical-ai"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-ethical-dark.svg" /><img src="./assets/lab-ethical-light.svg" width="32.6%" alt="Ethical AI" /></picture></a>
<a href="https://github.com/tofa19/smart_Parking_IoT"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-parking-dark.svg" /><img src="./assets/lab-parking-light.svg" width="32.6%" alt="Smart Parking IoT" /></picture></a>
<a href="https://github.com/tofa19/DMML-Project"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-dmml-dark.svg" /><img src="./assets/lab-dmml-light.svg" width="32.6%" alt="DMML Project" /></picture></a>
<a href="https://github.com/tofa19/WeatherNow"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-weather-dark.svg" /><img src="./assets/lab-weather-light.svg" width="32.6%" alt="WeatherNow" /></picture></a>
<a href="https://github.com/tofa19/idgo-frontend"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/lab-idgo-dark.svg" /><img src="./assets/lab-idgo-light.svg" width="32.6%" alt="idgo-frontend" /></picture></a>
</p>

<details>
<summary><b>🕹️ More from the archive (6 projects)</b></summary>
<br />

| Project | What it is |
| --- | --- |
| ♚ [Capture the King](https://github.com/tofa19/Python_game) | Python strategy board game |
| 💪 [FitFusion Gym](https://github.com/tofa19/FitFusion-Gym) | Interactive JavaScript site |
| 🏥 [Hospital Management System](https://github.com/tofa19/Hospital-Management-System) | Web application |
| 🧮 [Calculator](https://github.com/tofa19/Calculator) | JavaScript fundamentals |
| 🧾 [Matrimonial Bio Generator](https://github.com/tofa19/Biodata-form) | HTML form project |
| 🚚 [Courier Service](https://github.com/tofa19/Courier-Service) | Where it all started: Java |

</details>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ 05 · TELEMETRY ═══════════════════════════════ -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/h-telemetry-dark.svg" /><img src="./assets/h-telemetry-light.svg" width="100%" alt="05. Live telemetry: contributions, streaks and languages" /></picture>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./profile-3d-contrib/profile-night-rainbow.svg" />
  <img src="./profile-3d-contrib/profile-season-animate.svg" width="100%" alt="My contributions as a rotating 3D city skyline" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=tofa19&show_icons=true&hide_border=true&bg_color=0a0e1a&title_color=22d3ee&icon_color=8b5cf6&text_color=e5e7eb&ring_color=8b5cf6&rank_icon=github&include_all_commits=true&border_radius=16" />
  <img src="https://github-readme-stats.vercel.app/api?username=tofa19&show_icons=true&bg_color=ffffff&border_color=e2e8f0&title_color=0891b2&icon_color=7c3aed&text_color=1e293b&ring_color=7c3aed&rank_icon=github&include_all_commits=true&border_radius=16" height="170" alt="GitHub stats" />
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api/top-langs/?username=tofa19&layout=donut&hide_border=true&langs_count=6&bg_color=0a0e1a&title_color=22d3ee&text_color=e5e7eb&border_radius=16" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=tofa19&layout=donut&langs_count=6&bg_color=ffffff&border_color=e2e8f0&title_color=0891b2&text_color=1e293b&border_radius=16" height="170" alt="Top languages" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=tofa19&hide_border=true&background=0a0e1a&ring=8b5cf6&fire=22d3ee&currStreakLabel=22d3ee&sideLabels=e5e7eb&dates=94a3b8&currStreakNum=ffffff&sideNums=ffffff&stroke=1e293b&border_radius=16" />
  <img src="https://streak-stats.demolab.com?user=tofa19&background=ffffff&border=e2e8f0&ring=7c3aed&fire=0891b2&currStreakLabel=0891b2&sideLabels=1e293b&dates=64748b&currStreakNum=0f172a&sideNums=0f172a&stroke=e2e8f0&border_radius=16" width="70%" alt="Contribution streak" />
</picture>

</div>

<details>
<summary><b>📈 Show the activity timeline</b></summary>
<br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-activity-graph.vercel.app/graph?username=tofa19&bg_color=0a0e1a&color=22d3ee&line=8b5cf6&point=ffffff&area=true&area_color=8b5cf6&hide_border=true&radius=16" />
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=tofa19&bg_color=ffffff&color=0891b2&line=7c3aed&point=0f172a&area=true&area_color=7c3aed&hide_border=true&radius=16" width="100%" alt="Activity graph" />
</picture>
</details>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" /><img src="./assets/divider-light.svg" width="100%" alt="" /></picture>

<!-- ═══════════════════════════════ FOOTER ═══════════════════════════════ -->
<a href="mailto:toufiqueahamed12@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/footer-dark.svg" /><img src="./assets/footer-light.svg" width="100%" alt="Thanks for stopping by. Email toufiqueahamed12@gmail.com" /></picture></a>
