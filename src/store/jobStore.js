import { create } from 'zustand'
import { createJobRecord, updateJobRecord } from '../services/firebase'
// import { uploadFilesToPi } from '../services/api'
import { doc, onSnapshot } from "firebase/firestore"
import { db } from '../services/firebase'

const PRICE_BW    = 2   // ₹ per page B&W
const PRICE_COLOR = 5   // ₹ per page Color

function getExt(name) { return name.split('.').pop().toLowerCase() }

function getFileType(ext) {
  if (ext === 'pdf') return 'pdf'
  if (['doc', 'docx'].includes(ext)) return 'doc'
  return 'img'
}

function getFileIcon(ext) {
  if (ext === 'pdf') return '📄'
  if (['doc', 'docx'].includes(ext)) return '📝'
  return '🖼️'
}

function estimatePages(file) {
  const ext = getExt(file.name)
  if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) return 1
  if (ext === 'pdf') return Math.max(1, Math.round(file.size / 70000))
  return Math.max(1, Math.round(file.size / 4000))
}

function calcFilePrice(opts, pages) {
  const rate = opts.color === 'color' ? PRICE_COLOR : PRICE_BW
  const total = rate * pages * opts.copies
  return opts.sides === 'double' ? Math.round(total * 0.9) : total
}

function genId() {
  return Math.random().toString(36).substr(2, 9)
}

function genSessionId() {
  return Math.random().toString(36).substr(2, 12)
}

function genJobId() {
  return 'JOB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase()
}

const DEFAULT_OPTS = { color: 'bw', sides: 'single', orientation: 'portrait', copies: 1 }

export const useJobStore = create((set, get) => ({
  screen: 1,
  files: [],
  sessionId: genSessionId(),
  jobId: null,
  payMode: 'upi',
  printStatus: 'idle', // idle | queued | uploaded | printing | ready
  progress: 0,
  statusLog: [],
  unsubscribeFirestore: null,

  setScreen: (screen) => set({ screen }),
  setPayMode: (payMode) => set({ payMode }),
  
  addLog: (msg) => set((s) => ({ 
      statusLog: [...s.statusLog, { msg, time: new Date().toLocaleTimeString() }] 
  })),

  addFiles: (fileList) => {
    const allowed = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp']
    const newFiles = Array.from(fileList)
      .filter(f => allowed.includes(getExt(f.name)))
      .map(f => {
        const ext = getExt(f.name)
        const pages = estimatePages(f)
        return {
          id: genId(),
          file: f, // File Object
          name: f.name,
          size: f.size,
          ext,
          type: getFileType(ext),
          icon: getFileIcon(ext),
          pages,
          opts: { ...DEFAULT_OPTS },
        }
      })
    set((s) => ({ files: [...s.files, ...newFiles] }))
  },

  removeFile: (id) => {
    set((s) => ({ files: s.files.filter(f => f.id !== id) }))
  },

  updateFileOpts: (id, key, value) => {
    set((s) => ({
      files: s.files.map(f => f.id === id
        ? { ...f, opts: { ...f.opts, [key]: value } }
        : f
      )
    }))
  },

  getFilePrice: (f) => calcFilePrice(f.opts, f.pages),

  getGrandTotal: () => {
    return get().files.reduce((sum, f) => sum + get().getFilePrice(f), 0)
  },

  getTotalPages: () => {
    return get().files.reduce((sum, f) => sum + f.pages * f.opts.copies, 0)
  },

  getTotalSize: () => {
    return get().files.reduce((sum, f) => sum + f.size, 0)
  },

  formatSize: (bytes) => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  },

  listenToJob: (jobId) => {
     // Listen to Firestore doc updates
     const docRef = doc(db, 'jobs', jobId);
     const unsubscribe = onSnapshot(docRef, (docSnap) => {
       if (docSnap.exists()) {
           const data = docSnap.data();
           if (data.status) {
               set({ printStatus: data.status, progress: data.progress || get().progress });
           }
           if (data.logMessage) {
              get().addLog(data.logMessage);
           }
           if (data.status === 'ready') {
               unsub();
           }
       }
     });

     const unsub = () => {
         unsubscribe();
         set({ unsubscribeFirestore: null });
     };
     set({ unsubscribeFirestore: unsub });
  },

  startPrintJob: async () => {
      const state = get()
      const jid = genJobId()
      
      set({ jobId: jid, printStatus: 'queued', progress: 0 })
      state.addLog('Payment confirmed · Job created: ' + jid)

      try {
           // 1. Create Job in Firestore
           await createJobRecord(jid, {
               sessionId: state.sessionId,
               totalPrice: state.getGrandTotal(),
               totalPages: state.getTotalPages(),
               fileCount: state.files.length,
               payMode: state.payMode
           })
           
           // 2. Start Real-time listen
           state.listenToJob(jid);

           state.addLog('Uploading files to Raspberry Pi…')
           
           set({ printStatus: 'uploaded', progress: 50 }); // simulated sync progress
           
           // 3. Upload to Pi (Wait for it)
           // If Pi is not available, we catch error below. 
           // Uncomment line below when RaspberryPi works.
           // await uploadFilesToPi(jid, state.files);
           
           state.addLog('Files uploaded successfully ✓')
           await updateJobRecord(jid, { status: 'printing', progress: 50 });
           
           // Mocked Print Process from here on if PI backend doesn't exist yet:
           state.addLog('Converting files to PDF…')
           await new Promise(r => setTimeout(r, 1200))
           state.addLog('Sending to printer (lp command)…')
           await updateJobRecord(jid, { status: 'printing', progress: 80 });

           await new Promise(r => setTimeout(r, 2000))

           state.addLog('Print complete! Cleaning up temp files…')
           await updateJobRecord(jid, { status: 'ready', progress: 100 });
           
           // Go to complete screen
           setTimeout(() => set({ screen: 5 }), 1500);

      } catch (err) {
         state.addLog('Error: ' + err.message);
      }
  },

  reset: () => {
    const unsub = get().unsubscribeFirestore;
    if (unsub) unsub();
    set({
      files: [], screen: 1, printStatus: 'idle',
      jobId: null, statusLog: [], progress: 0,
      unsubscribeFirestore: null
    })
  }
}))
