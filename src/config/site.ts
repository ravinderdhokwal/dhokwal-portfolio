function env(key: keyof ImportMetaEnv, fallback: string): string {
  return import.meta.env[key] ?? fallback;
}

/** Site-wide values loaded from `.env`. Edit `.env` (see `.env.example`). */
export const site = {
  name: env("PUBLIC_SITE_NAME", "Ravinder Kumar"),
  handle: env("PUBLIC_SITE_HANDLE", "ravinder.kumar"),
  titleSuffix: env("PUBLIC_SITE_TITLE_SUFFIX", "RAVINDER KUMAR"),
  description: env(
    "PUBLIC_SITE_DESCRIPTION",
    "Software developer — projects, experience, and learning notes.",
  ),
  email: env("PUBLIC_SITE_EMAIL", "you@example.com"),
  github: env("PUBLIC_GITHUB_URL", "https://github.com/yourusername"),
  linkedin: env("PUBLIC_LINKEDIN_URL", "https://linkedin.com/in/yourusername"),
  statusMessage: env("PUBLIC_STATUS_MESSAGE", "open to opportunities"),
  resumePath: env("PUBLIC_RESUME_PATH", "/resume.pdf"),
} as const;
