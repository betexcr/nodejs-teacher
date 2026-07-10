import type { FlashcardDeck } from './types';

export const authSecurityDeck: FlashcardDeck = {
  "id": "auth-security",
  "slug": "auth-security",
  "title": "Auth & Security",
  "cards": [
    {
      "question": "Authentication vs authorization?",
      "explanation": "AuthN: who you are. AuthZ: what you may do."
    },
    {
      "question": "JWT structure?",
      "explanation": "header.payload.signature — verify signature and claims."
    },
    {
      "question": "access vs refresh tokens?",
      "explanation": "Short-lived access; longer refresh with rotation/revocation."
    },
    {
      "question": "password storage?",
      "explanation": "argon2/bcrypt hashing with salt — never plaintext."
    },
    {
      "question": "OWASP top risks?",
      "explanation": "Injection, broken auth, XSS, misconfig, SSRF…"
    },
    {
      "question": "helmet?",
      "explanation": "Sets security-related HTTP headers."
    },
    {
      "question": "CORS?",
      "explanation": "Browser enforces cross-origin rules; configure Allow-Origin carefully."
    },
    {
      "question": "CSRF?",
      "explanation": "Cross-site request forgery — tokens/SameSite cookies for cookie sessions."
    },
    {
      "question": "XSS defense?",
      "explanation": "Escape output, CSP, avoid dangerous HTML sinks."
    },
    {
      "question": "SQL injection?",
      "explanation": "Parameterized queries/ORM — never string-concat SQL."
    },
    {
      "question": "rate limiting?",
      "explanation": "Throttle abuse; Redis counters common."
    },
    {
      "question": "secrets management?",
      "explanation": "Env/secret manager — not git."
    },
    {
      "question": "OAuth2/OIDC?",
      "explanation": "Delegated auth; ID tokens vs access tokens."
    },
    {
      "question": "RBAC vs ABAC?",
      "explanation": "Roles vs attribute policies."
    },
    {
      "question": "dependency vulns?",
      "explanation": "npm audit, Dependabot, pin and patch."
    }
  ]
};
