/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_NAME: string;
  readonly PUBLIC_SITE_HANDLE: string;
  readonly PUBLIC_SITE_TITLE_SUFFIX: string;
  readonly PUBLIC_SITE_DESCRIPTION: string;
  readonly PUBLIC_SITE_EMAIL: string;
  readonly PUBLIC_GITHUB_URL: string;
  readonly PUBLIC_LINKEDIN_URL: string;
  readonly PUBLIC_STATUS_MESSAGE: string;
  readonly PUBLIC_RESUME_PATH: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
