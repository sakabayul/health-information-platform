import { describe, expect, it } from "vitest";

import { searchContent } from "@/services/search.service";
import { getArticleBySlug } from "@/services/article.service";
import { getDiseaseBySlug } from "@/services/disease.service";
import { getSymptomBySlug } from "@/services/symptom.service";

describe("content services", () => {
  it("finds content by slug", async () => {
    expect(await getArticleBySlug("pola-makan-seimbang")).not.toBeNull();
    expect(await getDiseaseBySlug("diabetes")).not.toBeNull();
    expect(await getSymptomBySlug("sakit-kepala")).not.toBeNull();
  });

  it("searches across content sources", async () => {
    const articleResults = await searchContent("istirahat");
    const diseaseResults = await searchContent("diabetes");
    expect(articleResults.some((result) => result.type === "ARTICLE")).toBe(true);
    expect(diseaseResults.some((result) => result.type === "DISEASE")).toBe(true);
  });
});