import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface LessonContentEditorProps {
  value: string;
  onChange: (val: string) => void;
  style?: React.CSSProperties;
}

const LessonContentEditor: React.FC<LessonContentEditorProps> = ({
  value,
  onChange,
  style,
}) => {
  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      style={style}
      modules={{
        toolbar: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          //   ["link", "image", "video"],
          ["clean"],
        ],
      }}
      formats={[
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "list",
        "bullet",
        "link",
        // "image",
        // "video",
      ]}
    />
  );
};

export default LessonContentEditor;
