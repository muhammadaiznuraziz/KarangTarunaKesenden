import React, { useState, useRef } from "react";
import { useCMS, MediaItem } from "../hooks/useCMS";
import {
  Search,
  Folder,
  FolderPlus,
  File,
  Image as ImageIcon,
  FileText,
  Video as VideoIcon,
  Plus,
  Upload,
  Copy,
  Trash2,
  Edit2,
  X,
  Check,
  Link2,
  Maximize2
} from "lucide-react";

interface MediaManagerProps {
  onSelect?: (url: string) => void;
  onClose?: () => void;
  selectMode?: boolean;
  allowedTypes?: Array<"image" | "video" | "pdf">;
  inline?: boolean;
}

export default function MediaManager({
  onSelect,
  onClose,
  selectMode = false,
  allowedTypes = ["image", "video", "pdf"],
  inline = false,
}: MediaManagerProps) {
  const { mediaFiles, addMediaFile, renameMediaFile, deleteMediaFile } = useCMS();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<string>("Semua");
  const [selectedFile, setSelectedFile] = useState<MediaItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [newFolderName, setNewFolderName] = useState("");
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [renameId, setRenameId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Extract unique folders
  const folders = ["Semua", ...Array.from(new Set(mediaFiles.map((f) => f.folder)))];

  // Filtered files
  const filteredFiles = mediaFiles.filter((file) => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = selectedFolder === "Semua" || file.folder === selectedFolder;
    const matchesType = allowedTypes.includes(file.type);
    return matchesSearch && matchesFolder && matchesType;
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processFiles = (files: FileList) => {
    setIsUploading(true);
    Array.from(files).forEach((file) => {
      let type: "image" | "video" | "pdf" = "image";
      if (file.type.includes("video")) type = "video";
      else if (file.type.includes("pdf") || file.name.endsWith(".pdf")) type = "pdf";

      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string || "";
        const folder = selectedFolder === "Semua" ? "Uploads" : selectedFolder;
        const size = (file.size / 1024).toFixed(0) + " KB";
        
        addMediaFile({
          name: file.name,
          type,
          url,
          folder,
          size,
        });
      };
      reader.readAsDataURL(file);
    });
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(`${files.length} file media berhasil diupload!`);
    }, 800);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    // Just select the newly declared folder so user can upload into it
    setSelectedFolder(newFolderName.trim());
    setNewFolderName("");
    setShowFolderInput(false);
  };

  const handleCopyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleStartRename = (item: MediaItem) => {
    setRenameId(item.id);
    setRenameValue(item.name);
  };

  const handleSaveRename = (id: string) => {
    if (renameValue.trim()) {
      renameMediaFile(id, renameValue.trim());
    }
    setRenameId(null);
  };

  const getFileIcon = (type: MediaItem["type"]) => {
    switch (type) {
      case "video":
        return <VideoIcon className="w-8 h-8 text-indigo-400" />;
      case "pdf":
        return <FileText className="w-8 h-8 text-rose-400" />;
      default:
        return <ImageIcon className="w-8 h-8 text-sky-400" />;
    }
  };

  const content = (
    <div className={`relative bg-slate-900 border border-slate-800 rounded-2xl w-full flex flex-col overflow-hidden shadow-2xl ${inline ? "h-full min-h-[500px]" : "max-w-6xl h-[85vh]"}`}>
      
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Folder className="w-6 h-6 text-sky-500" />
            <span>Media Manager</span>
            {selectMode && (
              <span className="text-xs bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded-full uppercase font-mono tracking-wider font-bold">
                Pilih Media
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-400">Upload dan kelola seluruh file media website tanpa koding</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

        {/* Toolbar */}
        <div className="p-4 bg-slate-950/40 border-b border-slate-800 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center gap-2 w-full sm:w-auto max-w-md bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari file media..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-sm text-white focus:outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFolderInput(!showFolderInput)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-xl text-sm transition-colors"
            >
              <FolderPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Folder Baru</span>
            </button>
            <button
              onClick={triggerUpload}
              disabled={isUploading}
              className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-sky-600/20 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? "Mengupload..." : "Upload File"}</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept="image/*,video/*,application/pdf"
              className="hidden"
            />
          </div>
        </div>

        {/* Create folder mini panel */}
        {showFolderInput && (
          <form onSubmit={handleCreateFolder} className="bg-slate-800/50 p-3 border-b border-slate-800 flex gap-2 items-center">
            <Folder className="w-4 h-4 text-sky-400 shrink-0" />
            <input
              type="text"
              placeholder="Nama folder baru..."
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-sm text-white focus:outline-none focus:ring-1 focus:ring-sky-500 max-w-xs"
              autoFocus
            />
            <button type="submit" className="px-3 py-1 bg-sky-600 text-white text-xs rounded-lg hover:bg-sky-500">
              Buat
            </button>
            <button type="button" onClick={() => setShowFolderInput(false)} className="text-slate-400 hover:text-white text-xs px-2">
              Batal
            </button>
          </form>
        )}

        {/* Content workspace */}
        <div className="flex-grow flex overflow-hidden">
          
          {/* Folders sidebar */}
          <div className="w-48 border-r border-slate-800 bg-slate-950/20 p-3 flex flex-col gap-1 shrink-0 overflow-y-auto hidden md:block">
            <p className="text-xs font-mono font-bold tracking-wider text-slate-500 px-2 py-1.5 uppercase">Kategori Folder</p>
            {folders.map((folder) => (
              <button
                key={folder}
                onClick={() => setSelectedFolder(folder)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition-colors ${
                  selectedFolder === folder
                    ? "bg-sky-500/10 text-sky-400 font-medium"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Folder className={`w-4 h-4 ${selectedFolder === folder ? "text-sky-400" : "text-slate-500"}`} />
                  <span className="truncate">{folder}</span>
                </span>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                  {folder === "Semua"
                    ? mediaFiles.length
                    : mediaFiles.filter((f) => f.folder === folder).length}
                </span>
              </button>
            ))}
          </div>

          {/* Media grid & drop-zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex-grow p-4 overflow-y-auto relative ${
              isDragOver ? "bg-sky-500/5 border-2 border-dashed border-sky-500/50 m-2 rounded-2xl" : ""
            }`}
          >
            {isDragOver && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-sky-400 pointer-events-none bg-slate-900/90 backdrop-blur-sm">
                <Upload className="w-12 h-12 mb-2 animate-bounce" />
                <p className="font-semibold text-lg">Lepaskan file Anda disini</p>
                <p className="text-sm text-sky-400/70">Mendukung Gambar, Video, dan PDF</p>
              </div>
            )}

            {filteredFiles.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
                <ImageIcon className="w-16 h-16 text-slate-700 mb-3" />
                <p className="text-lg font-medium text-slate-300">Belum ada file media</p>
                <p className="text-sm text-slate-500 max-w-sm mt-1">
                  Coba ganti filter folder, ketik kata kunci lain, atau seret & lepas file Anda di sini untuk mengupload secara instan.
                </p>
                <button
                  onClick={triggerUpload}
                  className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs rounded-xl"
                >
                  Pilih File Komputer
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredFiles.map((file) => {
                  const isSelected = selectedFile?.id === file.id;
                  return (
                    <div
                      key={file.id}
                      onClick={() => setSelectedFile(file)}
                      className={`group border rounded-2xl overflow-hidden bg-slate-950/40 cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? "border-sky-500 ring-2 ring-sky-500/30 shadow-lg"
                          : "border-slate-800 hover:border-slate-700 shadow-sm"
                      }`}
                    >
                      {/* Thumbnail Container */}
                      <div className="aspect-video bg-slate-950 flex items-center justify-center relative overflow-hidden shrink-0 border-b border-slate-800/50">
                        {file.type === "image" ? (
                          <img
                            src={file.url}
                            alt={file.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-1.5">
                            {getFileIcon(file.type)}
                            <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                              {file.type}
                            </span>
                          </div>
                        )}
                        <span className="absolute bottom-1.5 right-1.5 text-[10px] bg-slate-900/80 text-slate-300 px-1.5 py-0.5 rounded font-mono">
                          {file.size}
                        </span>
                      </div>

                      {/* File Details */}
                      <div className="p-3 flex-grow flex flex-col justify-between gap-2">
                        {renameId === file.id ? (
                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={renameValue}
                              onChange={(e) => setRenameValue(e.target.value)}
                              className="bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-xs text-white w-full focus:outline-none"
                              autoFocus
                            />
                            <button
                              onClick={() => handleSaveRename(file.id)}
                              className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-500"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <p className="text-xs font-medium text-slate-200 truncate" title={file.name}>
                            {file.name}
                          </p>
                        )}

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] font-mono text-slate-500">{file.folder}</span>
                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => handleStartRename(file)}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                              title="Ganti Nama"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleCopyUrl(file)}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white relative"
                              title="Salin URL"
                            >
                              {copiedId === file.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Link2 className="w-3 h-3" />
                              )}
                            </button>
                            <button
                              onClick={() => deleteMediaFile(file.id)}
                              className="p-1 rounded bg-red-950/40 hover:bg-red-900 text-red-400"
                              title="Hapus"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selection detail right sidebar */}
          <div className="w-72 border-l border-slate-800 bg-slate-950/40 p-4 overflow-y-auto hidden lg:block shrink-0">
            {selectedFile ? (
              <div className="space-y-4">
                <p className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">Detail Media</p>
                <div className="rounded-xl border border-slate-800 bg-slate-950 aspect-video flex items-center justify-center overflow-hidden relative">
                  {selectedFile.type === "image" ? (
                    <img src={selectedFile.url} alt={selectedFile.name} referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                  ) : (
                    getFileIcon(selectedFile.type)
                  )}
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono">NAMA FILE</p>
                    <p className="text-xs font-semibold text-white break-all">{selectedFile.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono">TIPE MEDIA</p>
                    <p className="text-xs text-slate-300 capitalize">{selectedFile.type}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono">UKURAN FILE</p>
                    <p className="text-xs text-slate-300">{selectedFile.size}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono">FOLDER LOKASI</p>
                    <p className="text-xs text-slate-300">{selectedFile.folder}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono">TANGGAL UPLOAD</p>
                    <p className="text-xs text-slate-300 font-mono">{new Date(selectedFile.uploadedAt).toLocaleString("id-ID")}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => handleCopyUrl(selectedFile)}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-xl border border-slate-700 transition-colors"
                  >
                    {copiedId === selectedFile.id ? (
                      <>
                        <Check className="w-4.5 h-4.5 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">Tersalin ke Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4.5 h-4.5" />
                        <span>Salin Tautan (URL)</span>
                      </>
                    )}
                  </button>

                  {selectMode && onSelect && (
                    <button
                      onClick={() => onSelect(selectedFile.url)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-sky-600/25 transition-all"
                    >
                      <Check className="w-4 h-4" />
                      <span>Gunakan Media Ini</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-600">
                <File className="w-10 h-10 mb-2 text-slate-800" />
                <p className="text-xs font-medium">Pilih file media untuk melihat detail informasi.</p>
              </div>
            )}
          </div>

        </div>

        {/* Footer actions for selecting on mobile/tablet */}
        {selectMode && selectedFile && onSelect && (
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-end lg:hidden shrink-0">
            <button
              onClick={() => onSelect(selectedFile.url)}
              className="flex items-center gap-2 px-6 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm rounded-xl transition-colors"
            >
              <Check className="w-4.5 h-4.5" />
              <span>Gunakan Media ({selectedFile.name.substring(0, 10)}...)</span>
            </button>
          </div>
        )}

        {/* SUCCESS UPLOAD NOTIFICATION */}
        {uploadSuccess && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-6 z-50" id="upload-success-modal">
            <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  UPLOAD BERHASIL
                </h3>
                <p className="text-xs text-slate-400 mt-2">
                  {uploadSuccess}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUploadSuccess(null)}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        )}

      </div>
    );

    if (inline) {
      return content;
    }

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        {content}
      </div>
    );
  }
