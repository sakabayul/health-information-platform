"use client";

import { useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { DiseaseCard } from "@/components/disease/disease-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Disease } from "@/models/disease";

const alphabet = ["Semua", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

export function DiseaseExplorer({ diseases }: { diseases: Disease[] }) {
  const [query, setQuery] = useState("");
  const [initial, setInitial] = useState("Semua");
  const [popularOnly, setPopularOnly] = useState(false);
  const filteredDiseases = diseases.filter((disease) => {
    const matchesQuery = `${disease.name} ${disease.shortDescription}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesInitial =
      initial === "Semua" || disease.name.startsWith(initial);
    const matchesPopular = !popularOnly || diseases.indexOf(disease) < 4;
    return matchesQuery && matchesInitial && matchesPopular;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari penyakit..."
          aria-label="Cari penyakit"
        />
        <Button
          type="button"
          variant={popularOnly ? "default" : "outline"}
          onClick={() => setPopularOnly((value) => !value)}
        >
          Sering dicari
        </Button>
      </div>
      <div className="flex flex-wrap gap-1">
        {alphabet.map((letter) => (
          <Button
            key={letter}
            type="button"
            size="sm"
            variant={initial === letter ? "default" : "ghost"}
            onClick={() => setInitial(letter)}
          >
            {letter}
          </Button>
        ))}
      </div>
      {filteredDiseases.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDiseases.map((disease) => (
            <DiseaseCard key={disease.id} disease={disease} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Penyakit tidak ditemukan"
          description="Coba kata kunci atau huruf lain."
        />
      )}
    </div>
  );
}
