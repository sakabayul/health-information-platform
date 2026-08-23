import type { MedicalReviewer } from "@/models/reviewer";

export const reviewers: MedicalReviewer[] = [
  { id: "reviewer-001", name: "dr. Maya Sari", slug: "maya-sari", title: "Dokter Umum", specialization: "Kesehatan preventif", bio: "Dokter yang meninjau akurasi informasi kesehatan umum." },
  { id: "reviewer-002", name: "dr. Bima Aditya", slug: "bima-aditya", title: "Dokter Spesialis Gizi Klinik", specialization: "Nutrisi klinis", bio: "Dokter yang meninjau topik nutrisi dan gaya hidup." },
];
