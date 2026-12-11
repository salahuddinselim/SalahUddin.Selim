import { MessageCircle } from "lucide-react"

interface ChatButtonProps {
  onClick: () => void
  label: string
}

export function ChatButton({ onClick, label }: ChatButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open chat"
      className="btn-secondary uppercase max-lg:h-11! max-lg:w-11! max-lg:p-0! lg:px-4! lg:py-2! lg:text-sm! lg:tracking-[0.12em]"
    >
      <MessageCircle size={18} className="md:hidden" />
      <MessageCircle size={16} className="hidden md:block lg:hidden" />
      <MessageCircle size={14} className="hidden lg:block" />
      <span className="hidden lg:inline">{label}</span>
    </button>
  )
}
