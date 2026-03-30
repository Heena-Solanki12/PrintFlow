import styles from './PriceBar.module.css'

export default function PriceBar({ grandTotal, screen, files, onContinue, onPay }) {
  // Hide on status & confirm screens
  if (screen >= 4) return null

  const disabled = screen === 1 && files.length === 0

  const handleClick = () => {
    if (screen === 3) {
      onPay()
    } else {
      onContinue()
    }
  }

  const btnLabel = screen === 3
    ? `Pay ₹${grandTotal} →`
    : 'Continue →'

  return (
    <div className={styles.bar}>
      <div>
        <div className={styles.label}>Grand Total</div>
        <div className={styles.amount}>
          ₹{grandTotal}
          {grandTotal === 0 && <span className={styles.amountSub}> (0 files)</span>}
        </div>
      </div>
      <button
        className={styles.ctaBtn}
        onClick={handleClick}
        disabled={disabled}
      >
        {btnLabel}
      </button>
    </div>
  )
}
