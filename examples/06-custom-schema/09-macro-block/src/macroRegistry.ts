// A global, runtime-mutable registry that maps a macro id to the decorations
// that should be injected before and after the macro's children.
//
// Each slot can be either:
//   - an HTML string  → injected via innerHTML
//   - an HTMLElement  → injected via appendChild (lets you put live, stateful
//                       DOM into the slot)
//
// In a real application this could be populated from a server response, a
// shared module, or any other side channel — the block render function only
// reads from it.
export type MacroDefinition = {
  before: string | HTMLElement;
  after: string | HTMLElement;
};

export const macroRegistry: Record<string, MacroDefinition> = {
  warning: {
    before: `
      <span class="macro-badge macro-badge-warning">
        <span class="macro-emoji">⚠️</span>
        Heads up
      </span>
    `,
    after: `
      <a class="macro-link" href="https://www.blocknotejs.org/" target="_blank" rel="noreferrer">
        Read the docs →
      </a>
    `,
  },
  note: {
    before: `
      <span class="macro-badge macro-badge-note">
        <span class="macro-emoji">📝</span>
        Note
      </span>
    `,
    after: `
      <span class="macro-meta">— the label on the left is a rich-text sub-block</span>
    `,
  },
};
