import { useJobStore } from './store/jobStore'
import Nav from './components/Nav'
import StepIndicator from './components/StepIndicator'
import PriceBar from './components/PriceBar'
import Screen1 from './screens/Screen1'
import Screen2 from './screens/Screen2'
import Screen3 from './screens/Screen3'
import Screen4 from './screens/Screen4'
import Screen5 from './screens/Screen5'
import styles from './App.module.css'

export default function App() {
  const store = useJobStore()

  const {
    screen, setScreen,
    files, addFiles, removeFile, updateFileOpts,
    sessionId, jobId,
    payMode, setPayMode,
    printStatus, progress, statusLog,
    formatSize, getFilePrice,
    startPrintJob,
    reset,
  } = store

  const grandTotal = store.getGrandTotal()
  const totalSize = store.getTotalSize()

  const handleContinue = () => {
    if (screen < 3) setScreen(screen + 1)
  }

  const handlePay = () => {
    startPrintJob()
    setScreen(4)
  }

  return (
    <div className={styles.app}>
      <Nav sessionId={sessionId} />

      {/* Step indicator — hide on status / confirm */}
      {screen <= 3 && <StepIndicator current={screen} />}

      {/* Screens */}
      <div className={styles.content}>
        {screen === 1 && (
          <Screen1
            files={files}
            addFiles={addFiles}
            removeFile={removeFile}
            totalSize={totalSize}
            formatSize={formatSize}
          />
        )}
        {screen === 2 && (
          <Screen2
            files={files}
            updateFileOpts={updateFileOpts}
            getFilePrice={getFilePrice}
          />
        )}
        {screen === 3 && (
          <Screen3
            files={files}
            getFilePrice={getFilePrice}
            grandTotal={grandTotal}
            payMode={payMode}
            setPayMode={setPayMode}
          />
        )}
        {screen === 4 && (
          <Screen4
            printStatus={printStatus}
            progress={progress}
            files={files}
            statusLog={statusLog}
            jobId={jobId}
          />
        )}
        {screen === 5 && (
          <Screen5
            files={files}
            grandTotal={grandTotal}
            sessionId={sessionId}
            reset={reset}
          />
        )}
      </div>

      {/* Sticky price bar */}
      <PriceBar
        grandTotal={grandTotal}
        screen={screen}
        files={files}
        onContinue={handleContinue}
        onPay={handlePay}
      />
    </div>
  )
}
