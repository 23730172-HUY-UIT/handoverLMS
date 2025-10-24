// import React from "react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
//
// interface LessonContentEditorProps {
//   value: string;
//   name?: string;
//   onChange: (val: string) => void;
//   style?: React.CSSProperties;
// }
//
// const LessonContentEditor: React.FC<LessonContentEditorProps> = ({
//   value,
//   onChange,
//   style,
// }) => {
//   return (
//     <ReactQuill
//       theme="snow"
//       value={value}
//       onChange={onChange}
//       style={style}
//       modules={{
//         toolbar: [
//           [{ header: [1, 2, false] }],
//           ["bold", "italic", "underline", "strike"],
//           [{ list: "ordered" }, { list: "bullet" }],
//           //   ["link", "image", "video"],
//           ["clean"],
//         ],
//       }}
//       formats={[
//         "header",
//         "bold",
//         "italic",
//         "underline",
//         "strike",
//         "list",
//         "bullet",
//         "link",
//         // "image",
//         // "video",
//       ]}
//     />
//   );
// };
//
// export default LessonContentEditor;


import React, { useImperativeHandle, forwardRef, useRef } from "react";
import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";

interface LessonContentEditorProps {
    value: string;
    name?: string;
    onChange: (val: string) => void;
    style?: React.CSSProperties;
}

// Tách cấu hình toolbar ra ngoài cho dễ bảo trì
const modules = {
    toolbar: [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["clean"],
    ],
};

const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "link",
];

// Component chính dùng forwardRef để tránh findDOMNode
const LessonContentEditor = forwardRef<ReactQuill, LessonContentEditorProps>(
    ({ value, onChange, style }, ref) => {
        const editorRef = useRef<ReactQuill>(null);

        // Cho phép component cha truy cập editor nếu cần
        useImperativeHandle(ref, () => editorRef.current as ReactQuill, []);

        return (
            <ReactQuill
                ref={editorRef}
                theme="snow"
                value={value}
                onChange={onChange}
                style={style}
                modules={modules}
                formats={formats}
            />
        );
    }
);

export default LessonContentEditor;

