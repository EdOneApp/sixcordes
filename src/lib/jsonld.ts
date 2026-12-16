// JSON.stringify does not escape "<", so raw admin-entered text (title, description)
// could close the surrounding <script> tag and inject arbitrary markup/script.
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
