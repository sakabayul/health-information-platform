import { describe, expect, it } from "vitest";

import { formatDate } from "@/lib/format-date";

describe("formatDate", () => {
  it("formats an ISO date for Indonesian content", () => {
    expect(formatDate("2026-08-10")).toContain("2026");
  });
});