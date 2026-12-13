<!-- ╔══════════════════════════════════════  HERO  ══════════════════════════════════════╗ -->
<div align="center">

<img src="./assets/hero.svg" width="100%" alt="Toufique Ahamed: full-stack engineer building IINONE, shipped GRS Learning and Certificate" />

<br />

<a href="mailto:toufiqueahamed12@gmail.com"><img src="./assets/btn-email.svg" height="52" alt="Email toufiqueahamed12@gmail.com" /></a>
<a href="https://www.linkedin.com/in/toufique-ahamed-71402a312"><img src="./assets/btn-linkedin.svg" height="52" alt="Connect on LinkedIn" /></a>
<a href="https://github.com/tofa19?tab=repositories"><img src="./assets/btn-github.svg" height="52" alt="Browse my repositories" /></a>

<br />

<img src="https://komarev.com/ghpvc/?username=tofa19&color=8b5cf6&style=flat-square&label=profile+visits" alt="Profile visits" />

</div>

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  01 · NOW SHIPPING  ══════════════════════════════════════╗ -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/h-now-dark.svg" />
  <img src="./assets/h-now-light.svg" width="100%" alt="01 — Now shipping: what I am building right now" />
</picture>

<img src="./assets/card-iinone.svg" width="100%" alt="IINONE: certification-body CRM, in active development" />

<p>
  <img src="./assets/card-grs.svg" width="49.4%" alt="GRS Learning: full course-selling platform, shipped" />
  <img src="./assets/card-certificate.svg" width="49.4%" alt="Certificate: certificate management platform, shipped" />
</p>

<details>
<summary><b>&nbsp;🛡️ Open the IINONE blueprint</b></summary>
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
<summary><b>&nbsp;🎓 Open the GRS Learning blueprint</b></summary>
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
<summary><b>&nbsp;📜 Open the Certificate blueprint</b></summary>
<br />

- 🏷️ Certificate issuing and lifecycle management
- 🖨️ Generated, print-ready certificate documents
- 🔎 Searchable records for verification

</details>

<p align="center"><sub>🔒 These are private team and client projects. Ask me for a live walkthrough.</sub></p>

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  02 · MODES  ══════════════════════════════════════╗ -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/h-modes-dark.svg" />
  <img src="./assets/h-modes-light.svg" width="100%" alt="02 — Choose your mode: flip a switch, get a different view" />
</picture>

<details>
<summary><picture><img src="./assets/switch-recruiter-off.svg" width="96%" alt="Recruiter mode switch: click to turn on" /></picture></summary>
<img src="./assets/switch-recruiter-on.svg" width="100%" alt="Recruiter mode: on" />

<table>
<tr>
<td width="50%" valign="top">

#### ⚡ In 30 seconds

**Full-stack engineer and CSE student** who ships complete, production-shaped SaaS platforms, from database to UI.

- 🚧 **IINONE**: multi-tenant CRM for ISO certification bodies
- ✅ **GRS Learning**: six-portal course platform with payments and video
- ✅ **Certificate**: certificate issuing and management

</td>
<td width="50%" valign="top">

#### 🎯 What I bring

- End-to-end ownership: schema → API → UI
- Secure, multi-tenant architecture
- Payments, queues, email and integrations
- Fast learner: AI/ML, compilers, IoT

📫 **[toufiqueahamed12@gmail.com](mailto:toufiqueahamed12@gmail.com)**

</td>
</tr>
</table>

</details>

<details>
<summary><picture><img src="./assets/switch-developer-off.svg" width="96%" alt="Developer mode switch: click to turn on" /></picture></summary>
<img src="./assets/switch-developer-on.svg" width="100%" alt="Developer mode: on" />

```ts
// How I build things
export const principles = {
  failClosed:   "routes are private until a decorator opens them",
  tenantScoped: "every query goes through prisma.scoped(tenantId)",
  pureCore:     "business rules live in an I/O-free package, tested alone",
  moneyIsInt:   "cents, never floats; webhooks are idempotent",
  typedE2E:     "API service types flow straight into the frontend",
  asyncJobs:    "queues for reminders, rollups and email",
} as const;
```

</details>

<details>
<summary><picture><img src="./assets/switch-collab-off.svg" width="96%" alt="Collaborator mode switch: click to turn on" /></picture></summary>
<img src="./assets/switch-collab-on.svg" width="100%" alt="Collaborator mode: on" />

| 💡 I'd love to build | 🤝 How to start |
| --- | --- |
| Products where **web platforms meet AI** | Send a short note about the idea to **[toufiqueahamed12@gmail.com](mailto:toufiqueahamed12@gmail.com)** |
| Developer tooling and automation | Or message me on **[LinkedIn](https://www.linkedin.com/in/toufique-ahamed-71402a312)** |
| Open-source projects that need a full-stack hand | Or open an issue on any of my repos |

</details>

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  03 · STACK  ══════════════════════════════════════╗ -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/h-stack-dark.svg" />
  <img src="./assets/h-stack-light.svg" width="100%" alt="03 — Tech arsenal: the tools I ship with" />
</picture>

<img src="./assets/tech-marquee.svg" width="100%" alt="TypeScript, Next.js, React, NestJS, PostgreSQL, Prisma, Redis, Tailwind CSS, Docker, Zod, Python, C++, C, Java, BullMQ, Stripe, Turborepo, pnpm, Arduino, Jupyter" />

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,nextjs,react,nestjs,nodejs,postgres,prisma,redis,tailwind,docker,python,cpp,java,arduino,git&perline=15&theme=dark" width="92%" alt="Tech icons" />
</p>

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  04 · LAB  ══════════════════════════════════════╗ -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/h-lab-dark.svg" />
  <img src="./assets/h-lab-light.svg" width="100%" alt="04 — Open-source lab: public experiments and side quests" />
</picture>

<table>
<tr>
<td align="center" width="33%"><br /><a href="https://github.com/tofa19/miniCompiler"><b>🔖 MiniLang Compiler</b></a><br /><sub>Lexer → parser → codegen</sub><br /><br /></td>
<td align="center" width="33%"><br /><a href="https://github.com/tofa19/ethical-ai"><b>⚖️ Ethical AI</b></a><br /><sub>Fairer ML for recruitment</sub><br /><br /></td>
<td align="center" width="33%"><br /><a href="https://github.com/tofa19/smart_Parking_IoT"><b>🅿️ Smart Parking IoT</b></a><br /><sub>Arduino · sensors · automation</sub><br /><br /></td>
</tr>
<tr>
<td align="center"><br /><a href="https://github.com/tofa19/DMML-Project"><b>🤖 DMML Project</b></a><br /><sub>Data mining · Jupyter</sub><br /><br /></td>
<td align="center"><br /><a href="https://github.com/tofa19/WeatherNow"><b>🌦️ WeatherNow</b></a><br /><sub>Live weather · JavaScript</sub><br /><br /></td>
<td align="center"><br /><a href="https://github.com/tofa19/idgo-frontend"><b>🪪 idgo-frontend</b></a><br /><sub>Product UI · JavaScript</sub><br /><br /></td>
</tr>
</table>

<details>
<summary><b>&nbsp;🕹️ Unlock the archive (6 more)</b></summary>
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

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  05 · TELEMETRY  ══════════════════════════════════════╗ -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/h-telemetry-dark.svg" />
  <img src="./assets/h-telemetry-light.svg" width="100%" alt="05 — Live telemetry: contributions, streaks and languages" />
</picture>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./profile-3d-contrib/profile-night-rainbow.svg" />
  <img src="./profile-3d-contrib/profile-green-animate.svg" width="100%" alt="My contributions as a rotating 3D city skyline" />
</picture>

<img src="https://github-readme-stats.vercel.app/api?username=tofa19&show_icons=true&hide_border=true&bg_color=0a0e1a&title_color=22d3ee&icon_color=8b5cf6&text_color=e5e7eb&ring_color=8b5cf6&rank_icon=github&include_all_commits=true&border_radius=16" height="170" alt="GitHub stats" />
<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=tofa19&layout=donut&hide_border=true&langs_count=6&bg_color=0a0e1a&title_color=22d3ee&text_color=e5e7eb&border_radius=16" height="170" alt="Top languages" />

<img src="https://streak-stats.demolab.com?user=tofa19&hide_border=true&background=0a0e1a&ring=8b5cf6&fire=22d3ee&currStreakLabel=22d3ee&sideLabels=e5e7eb&dates=94a3b8&currStreakNum=ffffff&sideNums=ffffff&stroke=1e293b&border_radius=16" width="70%" alt="Contribution streak" />

</div>

<details>
<summary><b>&nbsp;📈 Expand the activity timeline</b></summary>
<br />
<img src="https://github-readme-activity-graph.vercel.app/graph?username=tofa19&bg_color=0a0e1a&color=22d3ee&line=8b5cf6&point=ffffff&area=true&area_color=8b5cf6&hide_border=true&radius=16" width="100%" alt="Activity graph" />
</details>

<img src="./assets/divider.svg" width="100%" alt="" />

<!-- ╔══════════════════════════════════════  FOOTER  ══════════════════════════════════════╗ -->
<div align="center">

<a href="mailto:toufiqueahamed12@gmail.com"><img src="./assets/footer.svg" width="100%" alt="Thanks for stopping by — email toufiqueahamed12@gmail.com" /></a>

</div>
