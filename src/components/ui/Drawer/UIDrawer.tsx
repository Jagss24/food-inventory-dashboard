import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/clsx";

interface UIDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

const UIDrawer = ({
  open,
  onClose,
  title,
  children,
  className,
}: UIDrawerProps) => {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50 lg:hidden">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-text-primary/35 backdrop-blur-[2px] transition-opacity duration-200 ease-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 left-0 flex max-w-full">
            <DialogPanel
              transition
              className={cn(
                "pointer-events-auto h-full w-screen max-w-72 border-r bg-surface transition duration-300 ease-out data-closed:-translate-x-full",
                className,
              )}
            >
              <DialogTitle className="sr-only">{title}</DialogTitle>
              {children}
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default UIDrawer;
export type { UIDrawerProps };
