import { z } from "zod"
export const KINDS = ["audiensi", "sponsorship", "media_partner", "lainnya"] as const
export const KIND_LABEL: Record<(typeof KINDS)[number], string> = {
  audiensi: "Audiensi", sponsorship: "Sponsorship", media_partner: "Media partner", lainnya: "Lainnya",
}
// Batas panjang mengikuti check constraint di tabel partnership_requests.
export const partnershipSchema = z.object({
  org_name: z.string().trim().min(2, "Nama instansi minimal 2 huruf").max(120),
  contact_name: z.string().trim().min(2, "Nama kontak minimal 2 huruf").max(100),
  email: z.string().trim().email("Format email belum benar").max(150),
  phone: z.string().trim().max(30).optional(),
  kind: z.enum(KINDS, { message: "Pilih jenis kerja sama" }),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter").max(2000),
})
export type FormState = { ok: boolean; message: string; errors?: Record<string, string> }
