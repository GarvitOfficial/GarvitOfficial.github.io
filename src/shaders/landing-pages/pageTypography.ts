export type LandingPageCustomization = Record<string, unknown>;

export function applyPageCustomization(
  _frame: HTMLIFrameElement | null,
  _customization?: LandingPageCustomization,
) {
  // No-op when no typography/colour customization is supplied.
}

export function postPageCustomization(
  _frame: HTMLIFrameElement | null,
  _customization?: LandingPageCustomization,
) {
  // No-op when no typography/colour customization is supplied.
}
