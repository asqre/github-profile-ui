/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GITHUB_API_BASE: string
  readonly VITE_GITHUB_USERNAME: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
