# Charles Homepage

A fresh full-stack personal website for blogs, public projects, and password-protected family pages.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. In development, the family password defaults to `family` if `FAMILY_PASSWORD_HASH` is not set.

## Production setup

1. Generate secrets:

```bash
npm run hash-password -- "replace with a real family password"
openssl rand -base64 32
```

2. Create `.env` from `.env.example` and set:

```bash
FAMILY_PASSWORD_HASH=...
SESSION_SECRET=...
SITE_DOMAIN=example.com
FAANGMULA_DOMAIN=faangmula.fyi
NEXT_PUBLIC_SITE_URL=https://example.com
```

3. Deploy:

```bash
docker compose up -d --build
```

The default `docker compose up -d --build` starts the homepage plus placeholder Faangmula and Charlenet services. Replace `deploy/faangmula` and `deploy/charlenet` with the real project repos when you are ready to migrate them.

## Content

- Blog posts live in `src/content/blog`.
- Public/project metadata lives in `src/data/projects.ts`.
- Private Zeak photos live in the `family_media` Docker volume at `/data/family/zeak` in production, or `private/family/zeak` locally.

Private media is intentionally ignored by git and is only served through authenticated API routes.
