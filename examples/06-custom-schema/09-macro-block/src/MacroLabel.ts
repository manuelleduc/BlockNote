import { createBlockSpec, defaultProps } from "@blocknote/core";

// A tiny inline-content block used as the first child of a `macro` container.
// Because it declares `content: "inline"`, the label gets full rich-text
// editing for free — marks (bold/italic/...), mentions, suggestion menus,
// copy/paste, undo/redo — all via ProseMirror.
//
// Note: BlockNote's schema cannot currently restrict a non-container block to
// only appear inside a specific parent (`topLevel: false` is honored only for
// container blocks — see `packages/core/src/schema/blocks/createSpec.ts`
// `buildContainerNode`). This block is therefore kept out of the slash menu
// by convention rather than enforced by the schema.
export const macroLabelBlock = createBlockSpec(
  {
    type: "macroLabel",
    propSchema: {
      textColor: defaultProps.textColor,
    },
    content: "inline",
  },
  {
    render: () => {
      const dom = document.createElement("div");
      dom.className = "macro-label";
      return { dom, contentDOM: dom };
    },
  },
);
