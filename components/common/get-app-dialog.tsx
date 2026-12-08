"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AppChoices } from "@/components/common/app-choices";

export function GetAppDialog({
  open,
  onOpenChange,
  section,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  section: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl tracking-tight">Get the app</DialogTitle>
          <DialogDescription>Scan the code with your phone, or pick a store. Available on iOS, Android, and web.</DialogDescription>
        </DialogHeader>
        <AppChoices section={section} />
      </DialogContent>
    </Dialog>
  );
}
