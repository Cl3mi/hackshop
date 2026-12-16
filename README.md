# HackShop

**An intentionally vulnerable web shop for hands-on cybersecurity training.**
Built for my Bachelor's thesis at MCI Innsbruck, graded *Sehr gut* (1), and the basis of a peer-reviewed research paper presented at **NWISEd 2025**.

> [!WARNING]
> HackShop is **deliberately insecure** (SQL injection, stored XSS, broken access control, ...). Never deploy it on a public network or next to real data. It contains hard-coded demo credentials by design.

## Research

> **Cyber Security Training 2.0 - from theoretical learning to practical experience**
> Clemens Huber, Michael Kohlegger, Reinhard Bernsteiner, Christian Ploder (MCI Internationale Hochschule)
> *NWISEd 2025: Workshop on Co-Creating New Ways of Information Systems Education*, 10-11 September 2025, Maribor, Slovenia. CEUR Workshop Proceedings, Vol. 4076.
> **[Read the paper (PDF)](https://ceur-ws.org/Vol-4076/short7.pdf)**, licensed CC BY 4.0.

My thesis was rewritten as this short research paper. **A more extensive version is my Bachelor's thesis itself, which I'm happy to share. Send me a private message to request it.**

### What was done

Phishing and awareness courses are common, but secure-coding training is often static slide material. The study asks:

> *What is the impact of a practice-oriented training approach on learners' knowledge acquisition and perceived self-efficacy regarding SQL injection, compared to a purely theoretical approach?*

HackShop is the training platform built for this study. It is a realistic e-commerce site (products, reviews, cart, checkout, login) whose vulnerabilities learners can actually exploit and then learn to fix.

![Research methodology workflow](docs/images/paper-methodology.png)
<sub>Figure 1 from the paper (CC BY 4.0, created with napkin.ai).</sub>

**Design**
- Pre-test / post-test study with **28 participants**, randomly split into two groups:
  - **Group A**: theory only.
  - **Group B**: the same theory **plus** hands-on exercises on HackShop.
- Tests aligned with Bloom's taxonomy: *basic*, *application* and *transfer* knowledge. Reaction and learning were evaluated following the Kirkpatrick model (levels 1 and 2).
- Non-parametric analysis (Mann-Whitney U) because of the small sample.

**Key findings**

| Hypothesis | Result |
|---|---|
| H1: higher overall learning gain with practice | **Supported.** Mean gain 5.86 (theory + practice) vs. 2.21 (theory only), large effect (r = 0.726) |
| H2: higher application-knowledge gain | **Supported.** Large effect (r = 0.752) |
| H3: higher transfer-knowledge gain | Not supported. The difference was not significant (p = 0.286) |
| H4: novices (< 6 years IT experience) gain above average | Partially supported. Higher trend, not significant |

![Learning gain by group](docs/images/paper-learning-gain.png)
<sub>Figure 2 from the paper: general knowledge gain, theory only (A) vs. theory + practice (B).</sub>

In short: adding hands-on exercises significantly improved basic and application knowledge and learner confidence. Gains in transfer knowledge were limited, probably because of the short intervention and a single transfer test item. The paper discusses limitations (sample size, multiple-choice only, short duration) and directions for future work. The paper itself focuses on SQL injection. The original study also covered stored XSS and broken access control.

## The platform

| Shop | Product detail with reviews |
|---|---|
| ![Shop](docs/images/shop.png) | ![Product detail](docs/images/product-detail.png) |

### Exercise: SQL injection login bypass

The login query is built by string concatenation. Entering `admin' --` as username turns the password check into an SQL comment and logs the learner in as an administrator.

| 1. Payload in the login form | 2. Logged in as admin |
|---|---|
| ![SQLi payload](docs/images/sqli-payload.png) | ![SQLi result](docs/images/sqli-result.png) |

### Study flow and exercise material

After the pre-test, participants choose between two paths, theory only or theory plus the practice platform. The guided exercises (in German) walk through the attack step by step. A simulated intercepting proxy lets learners tamper with the voucher-validation response.

| Group selection | Guided exercises | Simulated proxy |
|---|---|---|
| ![Study groups](docs/images/study-groups.png) | ![Exercises](docs/images/exercises.png) | ![Proxy](docs/images/proxy.png) |

Learning material lives in [`public/theory.md`](public/theory.md), [`public/praxis.md`](public/praxis.md) and [`public/theory_praxis.md`](public/theory_praxis.md).

## Tech stack

- **Frontend:** React 18, Vite, React Router, SCSS
- **Backend:** Node.js, Express, `pg`, `jsonwebtoken`
- **Database:** PostgreSQL (schema and seed data in [`init.sql`](init.sql))
- **Deployment:** Docker Compose with nginx for the frontend

## Running locally

```bash
docker volume create hackshop_postgres_data   # the compose file expects an external volume
docker compose up --build
```

- Frontend: http://localhost
- API: http://localhost:3000

The frontend defaults to the hosted API. For a fully local setup, point it at your own backend at build time (see [`src/backendurl.jsx`](src/backendurl.jsx)):

```bash
VITE_BACKEND_URL=http://localhost:3000 docker compose up --build   # or: VITE_BACKEND_URL=... npm run dev
```

> Note: `Dockerfile.frontend` runs `npm run build` without that variable. To use it with Docker, add `ARG VITE_BACKEND_URL` / `ENV VITE_BACKEND_URL=$VITE_BACKEND_URL` before the build step and pass it as a build arg.

For development without Docker: `npm install && npm run dev` (frontend), `node server.js` (API, needs a reachable PostgreSQL, see the pool settings in `server.js`).

## Project layout

```
src/            React frontend (shop, login, cart, checkout, study pages)
server.js       Express API (intentionally vulnerable endpoints)
init.sql        Database schema and seed data
public/         Theory and exercise material shown to study participants
docs/images/    Screenshots and figures used in this README
```

## Citation

```bibtex
@inproceedings{huber2025cybersecurity,
  title     = {Cyber Security Training 2.0 - from theoretical learning to practical experience},
  author    = {Huber, Clemens and Kohlegger, Michael and Bernsteiner, Reinhard and Ploder, Christian},
  booktitle = {NWISEd 2025: Workshop on Co-Creating New Ways of Information Systems Education},
  series    = {CEUR Workshop Proceedings},
  volume    = {4076},
  year      = {2025},
  address   = {Maribor, Slovenia},
  url       = {https://ceur-ws.org/Vol-4076/short7.pdf}
}
```

## Contact

Want the full Bachelor's thesis, or have questions about the study? Send me a private message via my [GitHub profile](https://github.com/Cl3mi).
