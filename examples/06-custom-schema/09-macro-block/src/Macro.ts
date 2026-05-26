import { createBlockSpec, defaultProps } from "@blocknote/core";

import { macroRegistry } from "./macroRegistry";

// The Macro block — built with the vanilla `createBlockSpec` API as a
// *container* block (new in the `feat/nested-blocks` branch).
//
// It carries a single `id` prop used to look up the HTML to render in the
// "before" and "after" decoration slots, and hosts two child blocks:
//   - a `macroLabel` (rich-text label, content: "inline")
//   - a `paragraph`  (the body)
//
// The label is a real sub-block — so it supports marks, mentions, and every
// other inline feature that the editor's schema provides.
export const macroBlock = createBlockSpec(
  {
    type: "macro",
    propSchema: {
      textAlignment: defaultProps.textAlignment,
      textColor: defaultProps.textColor,
      id: {
        default: "" as const,
      },
    },
    content: "none",
    container: {
      min: 2,
      max: 2,
      defaultBlocks: ["macroLabel", "paragraph"],
    },
  },
  {
    render: (block) => {
      const wrapper = document.createElement("div");
      wrapper.className = "macro-block";

      // We pull from the "registry" what this block should insert before and after
      const definition = macroRegistry[block.props.id];

      const before = document.createElement("div");
      before.className = "macro-slot macro-slot-before";
      before.contentEditable = "false";
      const beforeContent = definition?.before ?? "";
      if (typeof beforeContent === "string") {
        before.innerHTML = beforeContent;
      } else {
        before.appendChild(beforeContent);
      }

      // The children container — PM will fill this with the macro's child
      // blocks (`macroLabel` and `paragraph`). PM only requires that
      // contentDOM is a descendant of dom, not a direct child, so the
      // before/after decorations can flank it.
      const childrenContainer = document.createElement("div");
      childrenContainer.className = "macro-content";

      const after = document.createElement("div");
      after.className = "macro-slot macro-slot-after";
      after.contentEditable = "false";
      const afterContent = definition?.after ?? "";
      if (typeof afterContent === "string") {
        after.innerHTML = afterContent;
      } else {
        after.appendChild(afterContent);
      }

      // You have full control over this HTML structure
      // and can inject the children container wherever you want
      wrapper.append(before, childrenContainer, after);

      return {
        dom: wrapper,
        contentDOM: childrenContainer,
      };
    },
  },
);
