import React from "react";
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["link", "code"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "indent",
  "link",
  "code",
];

interface QuillEditorProps {
  id: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const QuillEditor: React.FC<QuillEditorProps> = ({
  id,
  placeholder,
  value,
  onChange,
}) => {
  const handleOnChange = (newVal: string) => {
    if (newVal.replace(/<(.|\n)*?>/g, "").trim().length === 0) {
      newVal = ""; // for handling empty tags
    }
    onChange?.(newVal);
  };
  return (
    <ReactQuill
      id={id}
      theme="snow"
      placeholder={placeholder}
      onChange={handleOnChange}
      value={value}
    />
  );
};

export default QuillEditor;
