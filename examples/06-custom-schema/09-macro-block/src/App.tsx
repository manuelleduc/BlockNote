import { BlockNoteSchema, defaultBlockSpecs } from "@blocknote/core";
import "@blocknote/core/fonts/inter.css";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useCreateBlockNote } from "@blocknote/react";

import { macroBlock } from "./Macro";
import { macroLabelBlock } from "./MacroLabel";
import "./styles.css";
import {useState} from "react";

const schema = BlockNoteSchema.create({
  blockSpecs: {
    ...defaultBlockSpecs,
    macro: macroBlock(),
    macroLabel: macroLabelBlock(),
  },
});

type AppBlock = (typeof schema.BlockNoteEditor)["document"][number];

export default function App() {
  const editor = useCreateBlockNote({
    schema,
    initialContent: [
      {
        type: "paragraph",
        content:
          "Below3 are two macro blocks. Each is a *container* with two children:" +
          " a rich-text label (a `macroLabel` sub-block) and a paragraph body. The" +
          " label supports marks (bold, italic, …) and mentions just like any" +
          " other inline content. The `before`/`after` decorations come from a" +
          " global registry keyed by the macro's `kind` prop.",
      },
      {
        type: "macro",
        props: { kind: "warning" },
        children: [
          { type: "macroLabel", content: "Hydration" },
          { type: "paragraph", content: "Stay hydrated while editing" },
        ],
      },
      {
        type: "macro",
        props: { kind: "note" },
        children: [
          { type: "macroLabel", content: "Reminder" },
          {
            type: "paragraph",
            content: "Type a note here, then format the label on the left",
          },
        ],
      },
      {
        type: "paragraph",
        content:
          "Try bolding text in a label, or typing '@' to trigger a mention" +
          " — the document JSON updates live.",
      },
    ],
  });

  const [blocks, setBlocks] = useState<AppBlock[]>(editor.document);

  return (<div>
      <div>
          <BlockNoteView editor={editor} onChange={() => setBlocks(editor.document)}/>
      </div>
      <div>Document JSON:</div>
      <div className={"item bordered"}>
        <pre>
          <code>{JSON.stringify(blocks, null, 2)}</code>
        </pre>
      </div>
  </div>);
}
