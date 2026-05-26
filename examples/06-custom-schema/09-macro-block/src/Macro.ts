import { createBlockSpec, defaultProps } from "@blocknote/core";

import { macroRegistry } from "./macroRegistry";

// The Macro block — built with the vanilla `createBlockSpec` API as a
// *container* block (new in the `feat/nested-blocks` branch).
//
// It carries a single `kind` prop used to look up the HTML to render in the
// "before" and "after" decoration slots, and hosts two child blocks:
//   - a `macroLabel` (rich-text label, content: "inline")
//   - a `paragraph`  (the body)
//
// The label is a real sub-block — so it supports marks, mentions, and every
// other inline feature that the editor's schema provides.
//
// Important: the registry key is exposed as `kind`, not `id`. BlockNote's
// UniqueID extension already owns the `id` attribute on every block, and
// declaring a custom prop named `id` shadows it — `block.id` would then
// return the prop's value instead of the unique block identifier.
export const macroBlock = createBlockSpec(
  {
    type: "macro",
    propSchema: {
      textAlignment: defaultProps.textAlignment,
      textColor: defaultProps.textColor,
      kind: {
        default: "" as const,
      },
    },
    content: "none",
    container: {
      // At least 2 children so the seeded label + body shape always exists.
      // No max so the user can press Enter inside the body to add more
      // paragraphs inside the macro.
      min: 2,
      defaultBlocks: ["macroLabel", "paragraph"],
    },
  },
  {
    render: (block) => {
      const wrapper = document.createElement("div");
      wrapper.className = "macro-block";
      // The side menu (`packages/core/src/extensions/getDraggableBlockFromElement.ts`)
      // walks up the DOM looking for `data-node-type="blockContainer"` + `data-id`.
      // Container blocks aren't wrapped in a `blockContainer` PM node, so we
      // expose those attributes on our wrapper — hovering the macro's
      // decoration slots will then surface the side menu attached to the
      // macro itself, letting the user drag the whole block. Hovering on a
      // child still wins ancestor-traversal because the child's own
      // `blockContainer` wrapper is closer.
      wrapper.setAttribute("data-node-type", "blockContainer");
      wrapper.setAttribute("data-id", block.id);

      // We pull from the "registry" what this block should insert before and after
      const definition = macroRegistry[block.props.kind];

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
