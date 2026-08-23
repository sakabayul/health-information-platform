"use client";

import { useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { SymptomCard } from "@/components/symptom/symptom-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Symptom } from "@/models/symptom";

const alphabet = ["Semua", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

export function SymptomExplorer({ symptoms }: { symptoms: Symptom[] }) {
  const [query, setQuery] = useState("");
  const [initial, setInitial] = useState("Semua");
  const popular = symptoms.slice(0, 6);
  const filtered = symptoms.filter((symptom) => symptom.name.toLowerCase().includes(query.toLowerCase()) && (initial === "Semua" || symptom.name.startsWith(initial)));
  return <div className="space-y-8"><div className="flex flex-col gap-4 md:flex-row"><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari gejala..." aria-label="Cari gejala" /></div><div><p className="mb-3 text-sm font-medium">Gejala populer</p><div className="flex flex-wrap gap-2">{popular.map((symptom) => <Button key={symptom.id} asChild variant="outline"><a href={`/gejala/${symptom.slug}`}>{symptom.name}</a></Button>)}</div></div><div className="flex flex-wrap gap-1">{alphabet.map((letter) => <Button key={letter} type="button" size="sm" variant={initial === letter ? "default" : "ghost"} onClick={() => setInitial(letter)}>{letter}</Button>)}</div>{filtered.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((symptom) => <SymptomCard key={symptom.id} symptom={symptom} />)}</div> : <EmptyState title="Gejala tidak ditemukan" description="Coba kata kunci atau huruf lain." />}</div>;
}
