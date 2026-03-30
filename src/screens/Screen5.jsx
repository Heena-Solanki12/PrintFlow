import styles from './Screen5.module.css'

export default function Screen5({ files, grandTotal, sessionId, reset }) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={styles.screen}>
      {/* Hero */}
      <div className={styles.hero}>
        <span className={styles.bigIcon}>✅</span>
        <h1 className={styles.title}>Documents<br />ready!</h1>
        <p className={styles.sub}>
          Please collect your printouts from the kiosk tray.<br />
          Files will be deleted after confirmation.
        </p>
      </div>

      {/* Summary */}
      <div className={styles.summaryCard}>
        <div className={styles.summaryTitle}>Your order summary</div>
        <div className={styles.summaryRow}>
          <span>{files.length} file{files.length !== 1 ? 's' : ''} printed</span>
          <span className={styles.summaryAmount}>₹{grandTotal}</span>
        </div>
        <div className={styles.summaryRowMuted}>
          <span>Session #{sessionId.substr(0, 12)}</span>
          <span>Today, {time}</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className={styles.confirmBtns}>
        <button className={styles.btnReceived} onClick={reset}>
          ✓ Yes, I received my documents
        </button>
        <button className={styles.btnDispute}>
          ✗ I did not receive my printout
        </button>
      </div>

      <p className={styles.disclaimer}>
        By confirming receipt, your files will be permanently<br />
        deleted from our servers within 5 minutes.
      </p>
    </div>
  )
}
