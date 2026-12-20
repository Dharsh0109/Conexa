import { useState, useRef } from 'react'
import { Upload, X, FileText, Image } from 'lucide-react'

function FileIcon({ type }) {
  if (type?.startsWith('image/')) return <Image size={16} className="text-sage-500" />
  return <FileText size={16} className="text-moss-400" />
}

export default function FileUploadPreview({ label, accept, multiple = false, onChange }) {
  const [files, setFiles] = useState([])
  const inputRef = useRef(null)

  const handleFiles = (incoming) => {
    const arr = Array.from(incoming)
    const next = multiple ? [...files, ...arr] : arr
    setFiles(next)
    onChange?.(next)
  }

  const remove = (i) => {
    const next = files.filter((_, idx) => idx !== i)
    setFiles(next)
    onChange?.(next)
  }

  const onDrop = (e) => {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-sm font-medium text-moss-700">{label}</label>}

      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-sand-300 rounded-xl p-6 flex flex-col items-center
                   gap-2 cursor-pointer hover:border-sage-400 hover:bg-sage-50/30 transition-colors"
      >
        <Upload size={20} className="text-moss-300" />
        <p className="text-sm text-moss-500">Drop files here or <span className="text-sage-600 font-medium">browse</span></p>
        <p className="text-xs text-moss-300">{accept ?? 'Any file type'}</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-sand-50 border border-sand-200">
              <FileIcon type={file.type} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-moss-700 truncate">{file.name}</p>
                <p className="text-[10px] text-moss-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); remove(i) }}
                className="text-moss-300 hover:text-terracotta-400 transition-colors"
                aria-label="Remove file"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
