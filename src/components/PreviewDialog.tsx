import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
export function PreviewDialog({
  title,
  actions,
  children,
  onClose,
  onStep,
}: {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
  onClose: () => void;
  onStep?: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.body.style.overflow;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      className="m-auto rounded-xl w-[96vw] max-w-6xl h-[92dvh] backdrop:bg-black/80"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") onStep?.(-1);
        if (e.key === "ArrowRight") onStep?.(1);
      }}
    >
      <div className="h-full flex flex-col">
        <div className="flex items-center gap-3 p-3">
          <strong className="grow line-clamp-2 text-sm">{title}</strong>
          {actions}{" "}
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        {children}{" "}
      </div>
    </dialog>
  );
}
