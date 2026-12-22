import type { ReactNode } from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Sheet(props: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

type ContentProps = Omit<SheetPrimitive.Popup.Props, "title"> & {
  side?: "bottom" | "left"
  title: ReactNode
  footer?: ReactNode
}

function SheetContent({ side = "bottom", title, footer, className, children, ...props }: ContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/55 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        className={cn(
          "fixed z-50 flex flex-col bg-popover text-popover-foreground shadow-2xl outline-none transition-transform duration-200 ease-out",
          side === "bottom"
            ? "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-2xl data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full"
            : "inset-y-0 left-0 w-[min(88vw,380px)] data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
          <SheetPrimitive.Title className="font-heading text-lg font-semibold">{title}</SheetPrimitive.Title>
          <SheetPrimitive.Close aria-label="Закрыть" className="grid size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground">
            <XIcon className="size-5" />
          </SheetPrimitive.Close>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">{children}</div>
        {footer && <div className="flex gap-2 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">{footer}</div>}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  )
}

const SheetClose = SheetPrimitive.Close

export { Sheet, SheetContent, SheetClose }
