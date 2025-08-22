/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPENAI_API_KEY?: string
  readonly PERSONALITY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
