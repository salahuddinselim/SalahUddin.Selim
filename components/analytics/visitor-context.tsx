"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  lazy,
  Suspense,
  type ReactNode,
} from "react"

const VisitorPanel = lazy(() =>
  import("./visitor-panel").then((m) => ({ default: m.VisitorPanel })),
)

interface VisitorContextType {
  openPanel: () => void
  closePanel: () => void
}

const VisitorContext = createContext<VisitorContextType>({
  openPanel: () => {},
  closePanel: () => {},
})

export function useVisitorPanel() {
  return useContext(VisitorContext)
}

export function VisitorPanelProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  // Panel code is only fetched once someone opens it.
  const [loaded, setLoaded] = useState(false)
  const openPanel = useCallback(() => {
    setLoaded(true)
    setOpen(true)
  }, [])
  const closePanel = useCallback(() => setOpen(false), [])

  return (
    <VisitorContext.Provider value={{ openPanel, closePanel }}>
      {children}
      <Suspense fallback={null}>
        {loaded && <VisitorPanel open={open} onClose={closePanel} />}
      </Suspense>
    </VisitorContext.Provider>
  )
}
