import type { FlashcardDeck } from './types';

export const devopsDockerDeck: FlashcardDeck = {
  "id": "devops-docker",
  "slug": "devops-docker",
  "title": "Docker, K8s & CI/CD",
  "cards": [
    {
      "question": "What is Docker?",
      "explanation": "Package app + deps in images; run containers consistently."
    },
    {
      "question": "Dockerfile multi-stage?",
      "explanation": "Build in one stage; copy artifacts to slim runtime image."
    },
    {
      "question": "non-root user?",
      "explanation": "Run containers as non-root for security."
    },
    {
      "question": "HEALTHCHECK?",
      "explanation": "Container-level health; K8s prefers probes though."
    },
    {
      "question": "K8s Pod?",
      "explanation": "Smallest deployable unit — one or more containers."
    },
    {
      "question": "Deployment vs Service?",
      "explanation": "Deployment manages pods; Service networking/load-balance."
    },
    {
      "question": "liveness vs readiness?",
      "explanation": "livez restart; readyz remove from LB until ready."
    },
    {
      "question": "CI vs CD?",
      "explanation": "CI: build/test. CD: deploy automatically/safely."
    },
    {
      "question": "GitHub Actions?",
      "explanation": "YAML workflows on events (push/PR)."
    },
    {
      "question": "semantic versioning releases?",
      "explanation": "Tag images/git with semver."
    },
    {
      "question": "12-factor logs?",
      "explanation": "Stdout/stderr; aggregate externally."
    },
    {
      "question": "config via env?",
      "explanation": "Distinct from code; per-environment values."
    },
    {
      "question": "blue/green or canary?",
      "explanation": "Safer rollout strategies."
    },
    {
      "question": "infrastructure as code?",
      "explanation": "Terraform/Pulumi/CDK for cloud resources."
    },
    {
      "question": "observability triad?",
      "explanation": "Logs, metrics, traces."
    }
  ]
};
