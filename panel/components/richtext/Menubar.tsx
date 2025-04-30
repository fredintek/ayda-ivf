"use client";
import { Editor } from "@tiptap/react";
import React, { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  //   ImageIcon,
  Italic,
  LinkIcon,
  List,
  ListOrdered,
  Strikethrough,
} from "lucide-react";

type Props = {
  editor: Editor | null;
};

const Menubar = ({ editor }: Props) => {
  if (!editor) return null;

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  //   const handleImageUpload = () => {
  //     if (fileInputRef.current) {
  //       fileInputRef.current.click();
  //     }
  //   };

  //   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  //     const file = e.target.files?.[0];
  //     if (file && editor) {
  //       const reader = new FileReader();
  //       reader.onload = () => {
  //         editor
  //           .chain()
  //           .focus()
  //           .setImage({ src: reader.result as string })
  //           .run();
  //       };
  //       reader.readAsDataURL(file);
  //     }
  //   };

  const menubarData = useMemo(
    () => [
      {
        icon: Heading1,
        onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        pressed: editor.isActive("heading", { level: 1 }),
      },
      {
        icon: Heading2,
        onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        pressed: editor.isActive("heading", { level: 2 }),
      },
      {
        icon: Heading3,
        onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        pressed: editor.isActive("heading", { level: 3 }),
      },
      {
        icon: Bold,
        onClick: () => editor.chain().focus().toggleBold().run(),
        pressed: editor.isActive("bold"),
      },
      {
        icon: Italic,
        onClick: () => editor.chain().focus().toggleItalic().run(),
        pressed: editor.isActive("itallic"),
      },
      {
        icon: Strikethrough,
        onClick: () => editor.chain().focus().toggleStrike().run(),
        pressed: editor.isActive("strike"),
      },
      {
        icon: List,
        onClick: () => editor.chain().focus().toggleBulletList().run(),
        pressed: editor.isActive("bulletList"),
      },
      {
        icon: ListOrdered,
        onClick: () => editor.chain().focus().toggleOrderedList().run(),
        pressed: editor.isActive("orderedList"),
      },
      {
        icon: AlignLeft,
        onClick: () => editor.chain().focus().setTextAlign("left").run(),
        pressed: editor.isActive({ textAlign: "left" }),
      },
      {
        icon: AlignCenter,
        onClick: () => editor.chain().focus().setTextAlign("center").run(),
        pressed: editor.isActive({ textAlign: "center" }),
      },
      {
        icon: AlignRight,
        onClick: () => editor.chain().focus().setTextAlign("right").run(),
        pressed: editor.isActive({ textAlign: "right" }),
      },
      {
        icon: Highlighter,
        onClick: () => editor.chain().focus().toggleHighlight().run(),
        pressed: editor.isActive("highlight"),
      },
      {
        icon: LinkIcon,
        onClick: () => {
          const url = window.prompt("Insert Url");
          if (url) {
            editor
              .chain()
              .focus()
              .extendMarkRange("link")
              .setLink({ href: url })
              .run();
          }
        },
        pressed: editor.isActive("link"),
      },
      //   {
      //     icon: ImageIcon,
      //     onClick: handleImageUpload,
      //     pressed: false,
      //   },
    ],
    [editor]
  );

  return (
    <div className="flex items-center gap-2 rounded-md border border-[#d9d9d9] p-2 overflow-x-auto">
      {menubarData.map((item: any, idx: number) => {
        const Icon = item.icon;
        return (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={item.onClick}
            key={idx}
            className={`bg-ayda-gray-light text-ayda-black hover:bg-ayda-gray-dark hover:text-ayda-white rounded-md py-1 px-3 transition-colors duration-300 ease-in`}
          >
            {<Icon className="size-4" />}
          </motion.button>
        );
      })}
      {/* <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple={false}
      /> */}
    </div>
  );
};

export default Menubar;
