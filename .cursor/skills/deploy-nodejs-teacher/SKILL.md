---
name: deploy-nodejs-teacher
description: Deploy NodeTeacher to Vercel production.
---

# Deploy NodeTeacher

```powershell
cd c:\Code\nodejs-teacher
npm run build
npx vercel deploy --prod --yes --scope albmunmus-projects
```

- Brand: `NodeTeacher` / `nodeprep.vercel.app` (or linked project name)
- Storage prefix: `nodeprep` (do not collide with pythonprep)
- Confirm `src/config/brand.ts` before shipping
