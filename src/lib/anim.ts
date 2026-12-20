export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Animate a number into an element, keeping the same decimal places. */
export function tweenNumber(
  el: HTMLElement,
  to: number,
  decimals = 2,
  duration = 620,
): void {
  const from = Number(el.dataset.value ?? "0");
  el.dataset.value = String(to);

  if (!Number.isFinite(to)) {
    el.textContent = "--";
    return;
  }
  if (prefersReducedMotion() || !Number.isFinite(from) || from === to) {
    el.textContent = to.toFixed(decimals);
    return;
  }

  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (from + (to - from) * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Wire up a row of buttons as a single-select group. */
export function segmented(
  root: HTMLElement,
  onChange: (value: string) => void,
): (value: string) => void {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("button[data-value]")];

  const set = (value: string, silent = false) => {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.value === value));
    }
    if (!silent) onChange(value);
  };

  for (const button of buttons) {
    button.addEventListener("click", () => set(button.dataset.value ?? ""));
  }

  // Returned helper only updates the visual state (used when restoring saved input).
  return (value: string) => set(value, true);
}

export function store<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode, storage full: not worth interrupting anyone */
  }
}

export function load<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
