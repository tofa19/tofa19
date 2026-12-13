<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:0b1020,40:1e1b4b,75:7c3aed,100:22d3ee&height=260&section=header&text=TOUFIQUE%20AHAMED&fontSize=60&fontColor=ffffff&fontAlign=50&fontAlignY=42&animation=twinkling&stroke=22d3ee&strokeWidth=1&desc=I%20build%20platforms%20people%20actually%20use&descSize=20&descAlign=50&descAlignY=62" width="100%" alt="Toufique Ahamed" />

<img src="https://readme-typing-svg.herokuapp.com/?font=JetBrains+Mono&weight=700&size=20&duration=2400&pause=700&color=22D3EE&center=true&vCenter=true&multiline=false&repeat=true&width=780&height=40&lines=%3E+whoami;Full-stack+engineer+%E2%80%94+Next.js+%2B+NestJS+%2B+PostgreSQL;%3E+cat+now.txt;Shipping+IINONE%2C+a+certification-body+CRM+%F0%9F%9B%A1%EF%B8%8F;%3E+ls+~%2Fshipped;GRS+Learning+%F0%9F%8E%93++Certificate+%F0%9F%93%9C;%3E+echo+%24MOTTO;build+%E2%86%92+break+%E2%86%92+debug+%E2%86%92+rebuild" alt="Terminal-style typing intro" />

<br />

<a href="https://www.linkedin.com/in/toufique-ahamed-71402a312"><img src="https://img.shields.io/badge/-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="mailto:toufiqueahamed12@gmail.com"><img src="https://img.shields.io/badge/-toufiqueahamed12@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
<a href="https://github.com/tofa19?tab=repositories"><img src="https://img.shields.io/badge/-Repositories-161b22?style=for-the-badge&logo=github&logoColor=white" alt="Repositories" /></a>
<img src="https://komarev.com/ghpvc/?username=tofa19&color=7c3aed&style=for-the-badge&label=VISITORS" alt="Visitors" />

</div>

<br />

<!-- ─────────────────────────── CHOOSE YOUR PATH ─────────────────────────── -->

<div align="center">

### 🧭 Choose your path

<sub>Click the one that fits you</sub>

</div>

<details>
<summary>&nbsp;🧑‍💼&nbsp;&nbsp;<b>I'm hiring or recruiting</b>&nbsp;&nbsp;<sub>(30-second version)</sub></summary>
<br />

> **Toufique Ahamed:** full-stack engineer and CSE student who ships complete, production-shaped SaaS platforms.

- ✅ Built **GRS Learning**, a multi-role course platform with payments, video, background jobs and RBAC
- ✅ Built **Certificate**, a certificate issuing and management platform
- 🚧 Building **IINONE**, a multi-tenant CRM for ISO certification bodies
- 🧰 Core stack: **TypeScript · Next.js · NestJS · PostgreSQL · Prisma · Redis**
- 📫 Reach me at **[toufiqueahamed12@gmail.com](mailto:toufiqueahamed12@gmail.com)**

</details>

<details>
<summary>&nbsp;👩‍💻&nbsp;&nbsp;<b>I'm a developer</b>&nbsp;&nbsp;<sub>(show me the engineering)</sub></summary>
<br />

Things I care about when I build:

| Principle | What it looks like in my code |
| --- | --- |
| 🔒 **Fail closed** | Routes are private unless explicitly opened, and every query is tenant-scoped |
| 🧩 **Pure domain core** | Business rules live in an I/O-free shared package, tested on their own |
| 💸 **Money is integers** | Cents, not floats. Writes are atomic, and webhooks are idempotent |
| 🧵 **Typed end-to-end** | Shared Zod contracts and API types flow straight into the frontend |
| ⏱️ **Async where it belongs** | Queues and background jobs for reminders, rollups and email |

</details>

<details>
<summary>&nbsp;🤝&nbsp;&nbsp;<b>I want to collaborate</b>&nbsp;&nbsp;<sub>(let's build something)</sub></summary>
<br />

I'm open to interesting products, open-source tooling, and anything at the intersection of **web platforms × AI**.
Send me a short note about the idea at **[toufiqueahamed12@gmail.com](mailto:toufiqueahamed12@gmail.com)**, or message me on [LinkedIn](https://www.linkedin.com/in/toufique-ahamed-71402a312).

</details>

<br />

<!-- ─────────────────────────── MISSION CONTROL ─────────────────────────── -->

## 🛰️ Mission control

<table>
<tr>
<td colspan="2">

<h3>🛡️ IINONE &nbsp;<img src="https://img.shields.io/badge/LIVE%20BUILD-in%20progress-22c55e?style=flat-square&labelColor=0b1020" alt="In progress" /></h3>

**A lead-to-certificate CRM for management-system certification bodies.**
It covers the whole lifecycle: sales pipeline → application review → audit programme → proposals & fees → Stage 1 / Stage 2 audits → technical review → certification decision → surveillance → recertification.
ISO&nbsp;17021-1 impartiality checks run at every transition.

<img src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS" />
<img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma" />
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
<img src="https://img.shields.io/badge/pnpm_workspaces-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />

<details>
<summary><b>⚙️ Under the hood</b></summary>
<br />

```text
apps/web        Next.js App Router · server actions · zero direct DB access
apps/api        NestJS · Prisma schema & migrations · session guard on every route
packages/core   pure domain logic: workflow, manday engine, invoicing, booking, forms
```

- 🏢 **Multi-tenant:** every query is confined to one certification body
- 📐 **IAF-rule manday engine** for audit planning
- 🧾 Proposals, invoicing, pay links and subscriptions
- 🗓️ Public booking pages and a client portal
- 📨 Transactional email and PDF generation

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<h3>🎓 GRS Learning &nbsp;<img src="https://img.shields.io/badge/SHIPPED-%E2%9C%93-7c3aed?style=flat-square&labelColor=0b1020" alt="Shipped" /></h3>

**A full course-selling platform** with six experiences: storefront, student portal, instructor program, B2B organisations, delivery partners and admin.

<img src="https://img.shields.io/badge/Next.js-000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS" />
<img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white" alt="Redis" />
<img src="https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
<img src="https://img.shields.io/badge/Turborepo-EF4444?style=flat-square&logo=turborepo&logoColor=white" alt="Turborepo" />

<details>
<summary><b>⚙️ Under the hood</b></summary>
<br />

- 🗃️ 40-model PostgreSQL schema
- 🔐 JWT with rotating refresh tokens, argon2id, RBAC
- 💳 Stripe + PayPal with idempotent webhook fulfilment
- 🎬 Cloudflare Stream video uploads & signed playback
- 🐂 BullMQ jobs, Resend email, Twilio SMS
- 🧾 Shared Zod contracts across API and web

</details>

</td>
<td width="50%" valign="top">

<h3>📜 Certificate &nbsp;<img src="https://img.shields.io/badge/SHIPPED-%E2%9C%93-7c3aed?style=flat-square&labelColor=0b1020" alt="Shipped" /></h3>

**A certificate platform** for issuing, managing and verifying certificates, so every certificate has a record that can be trusted later.

<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Next.js-000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />

<details>
<summary><b>⚙️ Under the hood</b></summary>
<br />

- 🏷️ Certificate issuing and lifecycle management
- 🖨️ Generated, print-ready certificate documents
- 🔎 Searchable records for verification

</details>

</td>
</tr>
</table>

<p align="center"><sub>🔒 These are private team and client projects. Ask me for a walkthrough or demo.</sub></p>

<!-- ─────────────────────────── ARSENAL ─────────────────────────── -->

## ⚔️ Arsenal

<table align="center">
<tr>
<td align="center" width="140"><b>Languages</b></td>
<td><img src="https://skillicons.dev/icons?i=ts,js,python,cpp,c,java,php&theme=dark" alt="TypeScript, JavaScript, Python, C++, C, Java, PHP" /></td>
</tr>
<tr>
<td align="center"><b>Frontend</b></td>
<td><img src="https://skillicons.dev/icons?i=nextjs,react,tailwind,html,css&theme=dark" alt="Next.js, React, Tailwind, HTML, CSS" /></td>
</tr>
<tr>
<td align="center"><b>Backend</b></td>
<td><img src="https://skillicons.dev/icons?i=nestjs,nodejs,postgres,prisma,redis&theme=dark" alt="NestJS, Node.js, PostgreSQL, Prisma, Redis" /></td>
</tr>
<tr>
<td align="center"><b>Tooling</b></td>
<td><img src="https://skillicons.dev/icons?i=docker,git,github,pnpm,vscode,arduino&theme=dark" alt="Docker, Git, GitHub, pnpm, VS Code, Arduino" /></td>
</tr>
</table>

<details>
<summary><b>🔬 Side quests: AI, systems & hardware</b></summary>
<br />

| Area | What I've explored |
| --- | --- |
| 🤖 AI / ML | Data mining, NLP, and [ethical AI in recruitment](https://github.com/tofa19/ethical-ai) |
| 🧮 Compilers | [MiniLang Compiler](https://github.com/tofa19/miniCompiler): lexing, parsing, code generation |
| 🔌 IoT | [Smart Parking IoT](https://github.com/tofa19/smart_Parking_IoT) with Arduino |
| 📓 Research | [DMML Project](https://github.com/tofa19/DMML-Project) in Jupyter |

</details>

<!-- ─────────────────────────── ARCHIVE ─────────────────────────── -->

## 🗄️ Open-source archive

<table>
<tr>
<td align="center" width="33%"><a href="https://github.com/tofa19/WeatherNow"><b>🌦️ WeatherNow</b></a><br /><sub>Weather app · JavaScript</sub></td>
<td align="center" width="33%"><a href="https://github.com/tofa19/idgo-frontend"><b>🪪 idgo-frontend</b></a><br /><sub>Product UI · JavaScript</sub></td>
<td align="center" width="33%"><a href="https://github.com/tofa19/miniCompiler"><b>🔖 MiniLang</b></a><br /><sub>Compiler design</sub></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/tofa19/smart_Parking_IoT"><b>🅿️ Smart Parking</b></a><br /><sub>IoT · Arduino</sub></td>
<td align="center"><a href="https://github.com/tofa19/ethical-ai"><b>⚖️ Ethical AI</b></a><br /><sub>Responsible ML</sub></td>
<td align="center"><a href="https://github.com/tofa19/DMML-Project"><b>🤖 DMML</b></a><br /><sub>Data mining · Jupyter</sub></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/tofa19/Python_game"><b>♚ Capture the King</b></a><br /><sub>Strategy game · Python</sub></td>
<td align="center"><a href="https://github.com/tofa19/FitFusion-Gym"><b>💪 FitFusion Gym</b></a><br /><sub>Interactive site · JS</sub></td>
<td align="center"><a href="https://github.com/tofa19/Hospital-Management-System"><b>🏥 Hospital MS</b></a><br /><sub>Web application</sub></td>
</tr>
</table>

<details>
<summary><b>🕰️ Where it all started</b></summary>
<br />

- 🧮 [Calculator](https://github.com/tofa19/Calculator): JavaScript fundamentals
- 🧾 [Matrimonial Bio Generator](https://github.com/tofa19/Biodata-form): HTML forms
- 🚚 [Courier Service](https://github.com/tofa19/Courier-Service): my early Java days

</details>

<!-- ─────────────────────────── TIMELINE ─────────────────────────── -->

## 🧬 Evolution

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {'primaryColor':'#1e1b4b','primaryTextColor':'#e5e7eb','primaryBorderColor':'#22d3ee','lineColor':'#7c3aed'}}}%%
timeline
    title From first commit to production platforms
    Foundations : Java · HTML/CSS · JavaScript
    Exploration : ML & data mining · NLP · Ethical AI
    Low level   : Compiler design · C/C++ · IoT with Arduino
    Shipping    : 🎓 GRS Learning · 📜 Certificate
    Now         : 🛡️ IINONE
```

<!-- ─────────────────────────── TELEMETRY ─────────────────────────── -->

## 📡 Telemetry

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=tofa19&show_icons=true&hide_border=true&bg_color=0b1020&title_color=22d3ee&icon_color=7c3aed&text_color=e5e7eb&rank_icon=github&include_all_commits=true" height="175" alt="GitHub stats" />
<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=tofa19&layout=donut&hide_border=true&langs_count=6&bg_color=0b1020&title_color=22d3ee&text_color=e5e7eb" height="175" alt="Top languages" />

<img src="https://streak-stats.demolab.com?user=tofa19&hide_border=true&background=0b1020&ring=7c3aed&fire=22d3ee&currStreakLabel=22d3ee&sideLabels=e5e7eb&dates=9ca3af&currStreakNum=ffffff&sideNums=ffffff&stroke=1e1b4b" alt="Contribution streak" />

</div>

<details>
<summary><b>📈 Expand the contribution graph</b></summary>
<br />
<img src="https://github-readme-activity-graph.vercel.app/graph?username=tofa19&bg_color=0b1020&color=22d3ee&line=7c3aed&point=ffffff&area=true&area_color=7c3aed&hide_border=true" width="100%" alt="Activity graph" />
</details>

<br />

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tofa19/tofa19/output/github-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/tofa19/tofa19/output/github-snake.svg" />
  <img src="https://raw.githubusercontent.com/tofa19/tofa19/output/github-snake-dark.svg" alt="Snake eating my contributions" />
</picture>

<br /><br />

<a href="mailto:toufiqueahamed12@gmail.com"><img src="https://img.shields.io/badge/%E2%9C%89%EF%B8%8F_Say_hello-toufiqueahamed12%40gmail.com-7c3aed?style=for-the-badge&labelColor=0b1020" alt="Say hello" /></a>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:22d3ee,50:7c3aed,100:0b1020&height=140&section=footer&text=Thanks%20for%20visiting&fontSize=24&fontColor=ffffff&fontAlignY=70" width="100%" alt="" />

</div>
