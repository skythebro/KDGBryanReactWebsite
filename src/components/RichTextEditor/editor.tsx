import {useMemo, useRef} from "react";
import QuillEditor from "react-quill-new";
import "./editor.css";

interface EditorProps {
    value: string;
    onChange: (content: string) => void;
}

const Editor: React.FC<EditorProps> = ({value, onChange}) => {
    const quill = useRef<QuillEditor | null>(null);

    const modules = useMemo(
        () => ({
            toolbar: {
                container: [
                    [{font: []}],
                    [{header: [1, 2, 3, 4, false]}],
                    ["bold", "italic", "underline", "blockquote"],
                    [{color: []}],
                    [
                        {list: "ordered"},
                        {list: "bullet"},
                        {indent: "-1"},
                        {indent: "+1"},
                    ],
                    ["link"],
                    ["clean"],
                ],
            },
            clipboard: {
                matchVisual: true,
            },
        }),
        []
    );

    const formats = [
        "font",
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "blockquote",
        "list",
        "indent",
        "link",
        "color",
    ];

    return (
        <QuillEditor
            ref={(el) => (quill.current = el)}
            className={"editor"}
            value={value}
            formats={formats}
            modules={modules}
            onChange={onChange}
        />
    );
};

export default Editor;