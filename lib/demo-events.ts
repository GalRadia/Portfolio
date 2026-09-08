export const RUN_DEMO_EVENT = "portfolio:run-demo";

/** Lets the command palette start a project demo without prop-drilling. */
export function requestDemo(slug: string) {
  window.dispatchEvent(new CustomEvent(RUN_DEMO_EVENT, { detail: slug }));
}
