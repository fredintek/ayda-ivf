"use client";
import { Editor } from "@tiptap/react";
import React, { useMemo } from "react";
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

  const menubarData = useMemo(
    () => [
      {
        icon: Heading1,
        onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
      },
      {
        icon: Heading2,
        onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      },
      {
        icon: Heading3,
        onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      },
      {
        icon: Bold,
        onClick: () => editor.chain().focus().toggleBold().run(),
      },
      {
        icon: Italic,
        onClick: () => editor.chain().focus().toggleItalic().run(),
      },
      {
        icon: Strikethrough,
        onClick: () => editor.chain().focus().toggleStrike().run(),
      },
      {
        icon: List,
        onClick: () => editor.chain().focus().toggleBulletList().run(),
      },
      {
        icon: ListOrdered,
        onClick: () => editor.chain().focus().toggleOrderedList().run(),
      },
      {
        icon: AlignLeft,
        onClick: () => editor.chain().focus().setTextAlign("left").run(),
      },
      {
        icon: AlignCenter,
        onClick: () => editor.chain().focus().setTextAlign("center").run(),
      },
      {
        icon: AlignRight,
        onClick: () => editor.chain().focus().setTextAlign("right").run(),
      },
      {
        icon: Highlighter,
        onClick: () => editor.chain().focus().toggleHighlight().run(),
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
      },
    ],
    [editor]
  );

  return (
    <div className="flex items-center gap-2 rounded-md border border-[#d9d9d9] p-2 flex-wrap">
      {menubarData.map((item: any, idx: number) => {
        const Icon = item.icon;
        return (
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={item.onClick}
            key={idx}
            className={`bg-ayda-gray-light text-ayda-black hover:bg-ayda-gray-dark hover:text-ayda-white rounded-md py-1 px-3 transition-colors duration-300 ease-in`}
          >
            {<Icon className="size-4" />}
          </motion.button>
        );
      })}
    </div>
  );
};

export default Menubar;

//   const fileInputRef = useRef<HTMLInputElement | null>(null);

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

//   {
//     icon: ImageIcon,
//     onClick: handleImageUpload,
//   },

{
  /* <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple={false}
      /> */
}
