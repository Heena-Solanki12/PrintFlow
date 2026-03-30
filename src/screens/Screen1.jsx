import { useRef } from 'react'
import styles from './Screen1.module.css'

export default function Screen1({ files, addFiles, removeFile, totalSize, formatSize }) {
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    addFiles(e.dataTransfer.files)
  }

  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Upload<br />your files</h1>
      <p className={styles.sub}>PDF, DOCX, JPG, PNG · up to 25MB per file</p>

      <div
        className={styles.uploadZone}
        onClick={() => inputRef.current.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
          style={{ display: 'none' }}
          onChange={e => addFiles(e.target.files)}
        />
        <div className={styles.uploadIcon}>📎</div>
        <h3>Tap to select files</h3>
        <p>or drag &amp; drop from Files app</p>
        <div className={styles.formats}>
          {['PDF', 'DOCX', 'JPG', 'PNG', 'WEBP'].map(f => (
            <span key={f} className={styles.fmtTag}>{f}</span>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <>
          <div className={styles.fileList}>
            {files.map(f => (
              <div key={f.id} className={styles.fileCard}>
                <div className={`${styles.fileIcon} ${styles[f.type]}`}>{f.icon}</div>
                <div className={styles.fileInfo}>
                  <div className={styles.fileName}>{f.name}</div>
                  <div className={styles.fileMeta}>~{f.pages} page{f.pages !== 1 ? 's' : ''} · {formatSize(f.size)}</div>
                </div>
                <button className={styles.fileRemove} onClick={() => removeFile(f.id)}>✕</button>
              </div>
            ))}
          </div>
          <div className={styles.totalInfo}>
            {files.length} file{files.length !== 1 ? 's' : ''} · {formatSize(totalSize)} of 150 MB used
          </div>
        </>
      )}
    </div>
  )
}
