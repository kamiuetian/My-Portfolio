# Muhammad Kamran — engineering portfolio

Source for https://www.muhammadkamran.dev/, built with Next.js, TypeScript and Tailwind CSS.

The homepage features recent product work, experience, a downloadable CV and an employer-friendly contact path. The project archive includes 24 projects. FedWin, Benchwarmer FM and RoadEcho have case studies covering the problem, contribution, engineering decisions and verification scope.

## Run locally

```sh
npm ci
npm run dev
```

Use the existing Vercel project environment for connected services. Public portfolio content is read from `data/projects.json`; browsing it does not require a live project database. Contact delivery requires the configured `SEND_EMAIL` and `PASS` SMTP environment variables. Never commit or upload local credentials.

```sh
npm run build
npm run start
```

## Update content

- Project records and case studies: `data/projects.json`.
- Homepage introduction: `website-components/Banner.tsx`.
- Career history: `website-components/About.tsx`.
- Screenshots: `public/images/projects/`.
- CV: `public/MUHAMMAD_KAMRAN_Resume.pdf`.

Use verified contribution statements and label prototypes or restricted previews clearly. New screenshots should show an actual public product interface and avoid private customer or administrative data. The three December 2026 additions use direct website captures; the older featured artwork was composed from real screenshots in October 2026.

## Deployment and verification

The existing Vercel project is `my-portfolio`. Build and check the homepage, project index, case study pages, mobile navigation and CV download before promoting a deployment. Exercise contact success/failure with intercepted browser responses; do not send test emails without authorization.

`kamiuetian.github.io` and its ExamFlow video guide are separate deployments. This site links to the online CV and does not deploy or modify those repositories.
