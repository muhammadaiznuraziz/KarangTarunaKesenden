import { useState, useRef } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  Heading3,
  Link as LinkIcon,
  Image as ImageIcon,
  Video as VideoIcon,
  Quote,
  Code,
  List,
  ListOrdered,
  Table as TableIcon,
  Eye,
  FileCode,
  Sparkles,
  Maximize2
} from "lucide-react";
import MediaManager from "./MediaManager";

interface RichTextEditorProps {
  value?: string;
  initialValue?: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  value,
  initialValue,
  onChange,
  placeholder = "Ketik konten artikel atau deskripsi program di sini...",
}: RichTextEditorProps) {
  const textValue = value !== undefined ? value : (initialValue || "");
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [mediaPickerType, setMediaPickerType] = useState<"image" | "video">("image");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertText = (before: string, after: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selection = textarea.value.substring(start, end);
    const replacement = before + (selection || "teks") + after;

    const newValue =
      textarea.value.substring(0, start) +
      replacement +
      textarea.value.substring(end);

    onChange(newValue);

    // Reset selection in next event loop
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + (selection || "teks").length);
    }, 0);
  };

  const handleToolbarClick = (action: string) => {
    switch (action) {
      case "bold":
        insertText("<strong>", "</strong>");
        break;
      case "italic":
        insertText("<em>", "</em>");
        break;
      case "underline":
        insertText("<u>", "</u>");
        break;
      case "h1":
        insertText("\n<h1>", "</h1>\n");
        break;
      case "h2":
        insertText("\n<h2>", "</h2>\n");
        break;
      case "h3":
        insertText("\n<h3>", "</h3>\n");
        break;
      case "quote":
        insertText("\n<blockquote>\n  ", "\n</blockquote>\n");
        break;
      case "code":
        insertText("<pre><code>", "</code></pre>");
        break;
      case "bullet":
        insertText("\n<ul>\n  <li>Teks Butir 1</li>\n  <li>Teks Butir 2</li>\n</ul>\n");
        break;
      case "number":
        insertText("\n<ol>\n  <li>Teks Angka 1</li>\n  <li>Teks Angka 2</li>\n</ol>\n");
        break;
      case "link":
        const url = prompt("Masukkan Tautan URL:", "https://");
        if (url) {
          insertText(`<a href="${url}" target="_blank" class="text-sky-500 hover:underline">`, "</a>");
        }
        break;
      case "table":
        const tableHtml = `
<table class="w-full border-collapse border border-slate-700 my-4 text-sm">
  <thead>
    <tr class="bg-slate-800">
      <th class="border border-slate-700 p-2 text-left">Kolom 1</th>
      <th class="border border-slate-700 p-2 text-left">Kolom 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-slate-700 p-2">Data A</td>
      <td class="border border-slate-700 p-2">Data B</td>
    </tr>
  </tbody>
</table>
`;
        insertText(tableHtml);
        break;
      case "image":
        setMediaPickerType("image");
        setShowMediaPicker(true);
        break;
      case "video":
        setMediaPickerType("video");
        setShowMediaPicker(true);
        break;
      default:
        break;
    }
  };

  const handleMediaSelect = (url: string) => {
    setShowMediaPicker(false);
    if (mediaPickerType === "image") {
      insertText(`<img src="${url}" alt="Gambar Ilustrasi" class="rounded-2xl max-w-full my-6 border border-slate-800 shadow-xl" referrerPolicy="no-referrer" />`);
    } else {
      insertText(`<video src="${url}" controls class="rounded-2xl w-full my-6 border border-slate-800 shadow-xl" />`);
    }
  };

  return (
    <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/40 flex flex-col">
      {/* Tab Select & Toolbar Header */}
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800/80 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveTab("write")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "write"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Tulis (HTML)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "preview"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Pratinjau Visual</span>
          </button>
        </div>

        {activeTab === "write" && (
          <div className="flex flex-wrap items-center gap-1 bg-slate-950/50 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => handleToolbarClick("bold")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Tebal (Bold)"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("italic")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Miring (Italic)"
            >
              <Italic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("underline")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Garis Bawah (Underline)"
            >
              <Underline className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => handleToolbarClick("h1")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-mono text-xs font-bold"
              title="Heading 1"
            >
              H1
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("h2")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-mono text-xs font-bold"
              title="Heading 2"
            >
              H2
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("h3")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-mono text-xs font-bold"
              title="Heading 3"
            >
              H3
            </button>

            <div className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => handleToolbarClick("link")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Sisipkan Tautan"
            >
              <LinkIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("image")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Sisipkan Gambar (Media)"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("video")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Sisipkan Video (Media)"
            >
              <VideoIcon className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => handleToolbarClick("bullet")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Daftar Butir"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("number")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Daftar Angka"
            >
              <ListOrdered className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("quote")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Kutipan (Blockquote)"
            >
              <Quote className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("code")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Kode Program"
            >
              <Code className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToolbarClick("table")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
              title="Sisipkan Tabel"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Write panel / Preview panel */}
      <div className="flex-grow min-h-[300px] flex">
        {activeTab === "write" ? (
          <textarea
            ref={textareaRef}
            value={textValue}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-full min-h-[320px] bg-transparent text-sm font-mono text-slate-200 p-4 border-none focus:outline-none focus:ring-0 leading-relaxed resize-y"
          />
        ) : (
          <div className="w-full bg-slate-950 p-6 min-h-[320px] overflow-y-auto prose prose-invert prose-sky max-w-none">
            {textValue.trim() ? (
              <div
                dangerouslySetInnerHTML={{ __html: textValue }}
                className="space-y-4 text-slate-300 text-sm leading-relaxed"
              />
            ) : (
              <p className="text-slate-600 italic text-sm">Belum ada teks untuk dipratinjau.</p>
            )}
          </div>
        )}
      </div>

      {/* Optional helper footer */}
      <div className="p-2 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between px-3">
        <span className="text-[10px] font-mono text-slate-500">
          Format: HTML diperbolehkan. Gunakan toolbar untuk menyisipkan elemen.
        </span>
        <span className="text-[10px] font-mono text-slate-500 font-semibold">
          Karakter: {textValue.length}
        </span>
      </div>

      {/* Integrated Media Picker */}
      {showMediaPicker && (
        <MediaManager
          selectMode
          allowedTypes={mediaPickerType === "image" ? ["image"] : ["video"]}
          onSelect={handleMediaSelect}
          onClose={() => setShowMediaPicker(false)}
        />
      )}
    </div>
  );
}
