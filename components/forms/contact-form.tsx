"use client";

import { useState } from "react";
import { z } from "zod";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  subject: z.string().min(3, "Subjek wajib diisi"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

type ContactValues = z.infer<typeof contactSchema>;
const initialValues: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (state !== "idle") setState("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setState("error");
      setMessage(result.error.issues[0]?.message ?? "Periksa kembali formulir.");
      return;
    }
    setState("submitting");
    setMessage("");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setState("success");
    setMessage("Terima kasih. Pesan kamu berhasil dikirim.");
    setValues(initialValues);
  }

  return <form onSubmit={handleSubmit} className="space-y-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><div className="grid gap-2"><Label htmlFor="contact-name">Nama</Label><Input id="contact-name" value={values.name} onChange={(event) => update("name", event.target.value)} /></div><div className="grid gap-2"><Label htmlFor="contact-email">Email</Label><Input id="contact-email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} /></div></div><div className="grid gap-2"><Label htmlFor="contact-subject">Subjek</Label><Input id="contact-subject" value={values.subject} onChange={(event) => update("subject", event.target.value)} /></div><div className="grid gap-2"><Label htmlFor="contact-message">Pesan</Label><Textarea id="contact-message" rows={6} value={values.message} onChange={(event) => update("message", event.target.value)} /></div>{state === "error" && <Alert variant="destructive"><AlertTitle>Form belum lengkap</AlertTitle><AlertDescription>{message}</AlertDescription></Alert>}{state === "success" && <Alert><AlertTitle>Pesan terkirim</AlertTitle><AlertDescription>{message}</AlertDescription></Alert>}<Button type="submit" disabled={state === "submitting"}>{state === "submitting" ? "Mengirim..." : "Kirim pesan"}</Button></form>;
}
