"use client";
import React, { useEffect } from "react";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
// import Image from "@tiptap/extension-image";
import Menubar from "./Menubar";
import { useTranslations } from "next-intl";

type Props = {
  id: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

const Richtext = ({ id, placeholder, value, onChange }: Props) => {
  const t = useTranslations();

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: {
          HTMLAttributes: {
            class: "list-disc ml-[30px]",
          },
        },
        orderedList: {
          HTMLAttributes: {
            class: "list-decimal",
          },
        },
      }),
      Placeholder.configure({
        placeholder: placeholder || `${t("ENTER_TEXT")}...`,
      }),
      Highlight.configure({
        HTMLAttributes: {
          class: "bg-ayda-pink-dark !text-ayda-white",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          class: "text-blue-600 underline",
        },
      }),
      // Image.configure({
      //   HTMLAttributes: {
      //     class:
      //       "w-full max-w-[300px] aspect-square object-cover rounded-md mt-1",
      //   },
      // }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "min-h-[300px] max-h-[300px] border border-[#d9d9d9] focus:outline-none rounded-md p-2 placeholder:content text-sm md:text-base font-lato overflow-y-auto",
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor
        .getHTML()
        .replace(/<(\w+)(\s[^>]*)?>\s*(<br\s*\/?>)?\s*<\/\1>/gi, "")
        .trim(); // this is to replace all empty tags with ""
      onChange?.(html);
    },
    immediatelyRender: false,
  });

  // 🔁 Sync editor content with updated prop value
  useEffect(() => {
    if (editor && value !== undefined && editor.getHTML() !== value) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  return (
    <div className="flex flex-col gap-1">
      <Menubar editor={editor} />
      <EditorContent id={id} editor={editor} />
    </div>
  );
};

export default Richtext;
