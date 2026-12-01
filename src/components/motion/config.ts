/** Shared motion settings, matching the CSS `--ease-out-expo` token. */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Scroll reveals trigger once, when the element is 10% inside the viewport. */
export const REVEAL_VIEWPORT = { once: true, margin: "-10% 0px" } as const;
