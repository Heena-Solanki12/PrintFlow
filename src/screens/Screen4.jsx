import { useEffect, useState } from 'react'
import styles from './Screen4.module.css'

const STATUS_STEPS = [
  { key: 'payment',   label: 'Payment confirmed' },
  { key: 'received',  label: 'Files received by kiosk' },
  { key: 'printing',  label: 'Printing in progress' },
  { key: 'ready',     label: 'Ready to collect' },
]

function getStepState(stepKey, printStatus, activeStep) {
  const order = ['payment', 'received', 'printing', 'ready']
  const stepIdx  = order.indexOf(stepKey)
  const activeIdx = order.indexOf(activeStep)
  if (stepIdx < activeIdx) return 'done'
  if (stepIdx === activeIdx) return 'active'
  return 'pending'
}

function getActiveStep(printStatus) {
  if (printStatus === 'queued')   return 'received'
  if (printStatus === 'printing') return 'printing'
  if (printStatus === 'ready')    return 'ready'
  return 'payment'
}

function getStatusContent(printStatus, files, progress) {
  if (printStatus === 'queued') return {
    icon: '⏳', iconClass: 'queued',
    title: 'In queue…',
    desc: 'Uploading your files to the kiosk. Please wait.',
    progressLabel: 'Uploading files',
  }
  if (printStatus === 'printing') return {
    icon: '🖨️', iconClass: 'printing',
    title: 'Printing…',
    desc: 'Your documents are being printed.\nPlease wait near the kiosk.',
    progressLabel: `Printing · ${progress}% done`,
  }
  return {
    icon: '✅', iconClass: 'ready',
    title: 'Done!',
    desc: 'Your documents are ready to collect.',
    progressLabel: 'Complete',
  }
}

export default function Screen4({ printStatus, progress, files, statusLog, jobId }) {
  const activeStep = getActiveStep(printStatus)
  const content    = getStatusContent(printStatus, files, progress)
  const doneCount  = files.filter((_, i) => (i / files.length) * 100 < progress).length

  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Your job<br />is printing</h1>
      <p className={styles.sub}>We'll notify you when it's ready to collect</p>

      {/* Status card */}
      <div className={styles.statusCard}>
        <div className={`${styles.statusIcon} ${styles[content.iconClass]}`}>
          {content.icon}
        </div>
        <div className={styles.statusTitle}>{content.title}</div>
        <div className={styles.statusDesc}>
          {content.desc.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }} />
        </div>
        <div className={styles.progressLabel}>
          <span>{doneCount} of {files.length} files done</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Step tracker */}
      <div className={styles.statusSteps}>
        {STATUS_STEPS.map((step, i) => {
          const state = getStepState(step.key, printStatus, activeStep)
          const label = step.key === 'printing' && printStatus === 'printing'
            ? `Printing in progress (file ${Math.max(1, doneCount + 1)}/${files.length})`
            : step.label
          return (
            <div key={step.key} className={styles.sstep}>
              <div className={`${styles.sstepDot} ${styles[state]}`}>
                {state === 'done' ? '✓' : state === 'active' ? '⟳' : i + 1}
              </div>
              <div className={`${styles.sstepLabel} ${styles[state]}`}>{label}</div>
            </div>
          )
        })}
      </div>

      {/* Job ID */}
      {jobId && (
        <div className={styles.jobIdBox}>
          <span className={styles.jobIdLabel}>Job ID</span>
          <span className={styles.jobIdVal}>{jobId}</span>
        </div>
      )}

      {/* Warning */}
      <div className={styles.warningBox}>
        <span className={styles.warnIcon}>⚠️</span>
        <div className={styles.warnText}>
          This page updates in real-time. Keep it open until you collect your documents.{' '}
          <strong>Do not close this tab.</strong>
        </div>
      </div>

      {/* Log */}
      {statusLog.length > 0 && (
        <div className={styles.logBox}>
          {statusLog.map((l, i) => (
            <div key={i} className={styles.logRow}>
              <span className={styles.logTime}>{l.time}</span>
              <span className={styles.logMsg}>{l.msg}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
