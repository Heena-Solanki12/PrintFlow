import styles from './Screen3.module.css'

const PAY_METHODS = [
  { id: 'upi',     icon: '📱', label: 'UPI' },
  { id: 'card',    icon: '💳', label: 'Card' },
  { id: 'netbank', icon: '🏦', label: 'Net Banking' },
  { id: 'wallet',  icon: '👛', label: 'Wallet' },
]

export default function Screen3({ files, getFilePrice, grandTotal, payMode, setPayMode }) {
  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Review &amp;<br />pay</h1>
      <p className={styles.sub}>Confirm your order before paying</p>

      <div className={styles.summary}>
        {files.map(f => (
          <div key={f.id} className={styles.payRow}>
            <div>
              <div className={styles.payName}>{f.name}</div>
              <div className={styles.payMeta}>
                {f.opts.color === 'color' ? 'Color' : 'B&W'} · {f.opts.sides === 'single' ? 'Single' : 'Double'} · {f.opts.orientation === 'portrait' ? 'Portrait' : 'Landscape'} · {f.opts.copies} cop{f.opts.copies !== 1 ? 'ies' : 'y'} · {f.pages} pages
              </div>
            </div>
            <div className={styles.payPrice}>₹{getFilePrice(f)}</div>
          </div>
        ))}
      </div>

      <div className={styles.payTotal}>
        <div>
          <div className={styles.totalLabel}>Total Amount</div>
        </div>
        <div className={styles.totalAmount}>₹{grandTotal}</div>
      </div>

      <div className={styles.methodSection}>
        <div className={styles.methodTitle}>Pay with</div>
        <div className={styles.methods}>
          {PAY_METHODS.map(m => (
            <div
              key={m.id}
              className={[styles.method, payMode === m.id ? styles.active : ''].join(' ')}
              onClick={() => setPayMode(m.id)}
            >
              <div className={styles.methodIcon}>{m.icon}</div>
              <div className={styles.methodLabel}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.secureChip}>🔒 Secured by Razorpay · PCI DSS compliant</div>
    </div>
  )
}
