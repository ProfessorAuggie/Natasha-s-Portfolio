import {
  useRef,
  useEffect,
  type ReactNode,
  type KeyboardEventHandler,
} from "react";
import { Toast } from "./Feedback";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  maxWidth: string;
  toolbar?: ReactNode;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
};

export default function Modal({
  open,
  title,
  children,
  onClose,
  maxWidth,
  toolbar,
  onKeyDown,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (!open) return;
    dialog.showModal();
    dialog.scrollTop = 0;
    if (matchMedia("(pointer: fine)").matches)
      dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, [open]);
  return (
    <dialog
      data-lenis-prevent=""
      ref={ref}
      onKeyDown={onKeyDown}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={`w-[94vw] ${maxWidth} max-h-[90dvh] backdrop:bg-black/70`}
    >
      <header className="sticky top-0 flex justify-between items-center px-5 py-3">
        <h2 className="text-2xl">{title}</h2>
        {open && toolbar}
        <button aria-label="Close modal" className="p-2" onClick={onClose}>
          <X />
        </button>
      </header>
      {open && (
        <div className={toolbar !== undefined ? "" : "p-5 sm:p-8"}>
          {children}
        </div>
      )}
      {open && <Toast modal />}
    </dialog>
  );
}
