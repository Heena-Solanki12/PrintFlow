import styles from './Screen2.module.css'

function ToggleGroup({ label, options, value, onChange, accent }) {
  return (
    <div className={styles.optionGroup}>
      <label>{label}</label>
      <div className={styles.toggleRow}>
        {options.map(([val, text]) => (
          <button
            key={val}
            className={[
              styles.toggleBtn,
              value === val ? styles.active : '',
              accent && val !== 'bw' ? styles.accent : '',
            ].join(' ')}
            onClick={() => onChange(val)}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  )
}

function CopiesControl({ value, onChange }) {
  return (
    <div className={styles.optionGroup}>
      <label>Copies</label>
      <div className={styles.copiesRow}>
        <button className={styles.copiesBtn} onClick={() => onChange(Math.max(1, value - 1))}>−</button>
        <span className={styles.copiesVal}>{value}</span>
        <button className={styles.copiesBtn} onClick={() => onChange(Math.min(20, value + 1))}>+</button>
      </div>
    </div>
  )
}

export default function Screen2({ files, updateFileOpts, getFilePrice }) {
  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Print<br />settings</h1>
      <p className={styles.sub}>Configure each file independently</p>

      {files.map(f => (
        <div key={f.id} className={styles.optionCard}>
          <div className={styles.cardHeader}>
            <div className={`${styles.fileIcon} ${styles[f.type]}`}>{f.icon}</div>
            <div className={styles.fileDetails}>
              <div className={styles.fileName}>{f.name}</div>
              <div className={styles.filePages}>{f.pages} page{f.pages !== 1 ? 's' : ''}</div>
            </div>
            <div className={styles.filePrice}>₹{getFilePrice(f)}</div>
          </div>

          <div className={styles.optionGrid}>
            <ToggleGroup
              label="Color Mode"
              options={[['bw', 'B&W'], ['color', 'Color']]}
              value={f.opts.color}
              onChange={v => updateFileOpts(f.id, 'color', v)}
              accent
            />
            <ToggleGroup
              label="Sides"
              options={[['single', 'Single'], ['double', 'Double']]}
              value={f.opts.sides}
              onChange={v => updateFileOpts(f.id, 'sides', v)}
            />
            <ToggleGroup
              label="Orientation"
              options={[['portrait', 'Portrait'], ['landscape', 'Landscape']]}
              value={f.opts.orientation}
              onChange={v => updateFileOpts(f.id, 'orientation', v)}
            />
            <CopiesControl
              value={f.opts.copies}
              onChange={v => updateFileOpts(f.id, 'copies', v)}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
