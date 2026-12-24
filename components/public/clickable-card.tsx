"use client"
import { useState, type ReactNode } from "react"
import { DetailModal, type DetailItem } from "./detail-modal"

export function ClickableCard({ item, children, className }: { item: DetailItem; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`block w-full text-left ${className ?? ""}`}>
        {children}
      </button>
      {open && <DetailModal item={item} onClose={() => setOpen(false)} />}
    </>
  )
}
