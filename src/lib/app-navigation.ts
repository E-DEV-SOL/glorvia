export const APP_NAVIGATE_EVENT = "glorvia:navigate";

export function navigateToSection(id: string) {
  if (typeof window === "undefined") return;
  const cleanId = id.replace(/^#/, "");
  if (!cleanId) return;

  window.dispatchEvent(
    new CustomEvent<{ id: string }>(APP_NAVIGATE_EVENT, {
      detail: { id: cleanId },
    })
  );
}
