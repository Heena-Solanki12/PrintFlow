import styles from './StepIndicator.module.css'

const STEPS = ['Upload', 'Options', 'Payment', 'Status', 'Confirm']

export default function StepIndicator({ current }) {
  return (
    <div className={styles.steps}>
      {STEPS.map((label, i) => {
        const n = i + 1
        const isDone   = n < current
        const isActive = n === current
        return (
          <div
            key={n}
            className={[styles.step, isDone ? styles.done : '', isActive ? styles.active : ''].join(' ')}
          >
            <div className={styles.dot}>
              {isDone ? '✓' : n}
            </div>
            <div className={styles.label}>{label}</div>
          </div>
        )
      })}
    </div>
  )
}
