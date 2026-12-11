"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { X } from "lucide-react"

/**
 * Pop-up for full details. A native modal <dialog>, so the browser handles the
 * focus trap, Escape, returning focus, and stacking above the navbar.
 * Render it only while open; `onClose` should unmount it.
 */
export function DetailDialog({
  label,
  onClose,
  children,
  footer,
}: {
  label: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        // The dialog has no padding, so only a click on the backdrop hits it directly.
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="detail-dialog m-auto w-[min(94vw,660px)] max-w-none overflow-hidden rounded-lg border border-accent/25 bg-[#0c1114] p-0 text-left text-foreground shadow-[0_30px_90px_rgba(0,0,0,0.7),0_0_50px_rgba(0,217,255,0.08)]"
    >
      <div className="relative flex max-h-[86dvh] flex-col">
        <button
          type="button"
          aria-label="Close details"
          onClick={() => ref.current?.close()}
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0c1114]/85 text-foreground transition-colors duration-300 hover:border-accent/60 hover:text-accent"
        >
          <X size={18} aria-hidden />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && (
          <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 p-4 sm:px-6">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  )
}
