import { SearchResults } from "@/components/search/search-results";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";
import { searchContent } from "@/services/search.service";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = await searchContent(q);
  return (
    <Container className="py-12">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-medium text-primary">Health Platform</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">
          Cari informasi kesehatan.
        </h1>
        <form action="/search" className="mt-8 flex gap-2">
          <Input
            name="q"
            defaultValue={q}
            placeholder="Cari penyakit, gejala, makanan, atau tips kesehatan..."
            aria-label="Cari informasi kesehatan"
          />
          <Button type="submit">Cari</Button>
        </form>
        {q ? (
          <p className="mt-8 text-sm text-muted-foreground">
            Menampilkan {results.length} hasil untuk “{q}”
          </p>
        ) : (
          <p className="mt-8 text-muted-foreground">
            Masukkan kata kunci untuk mencari artikel, penyakit, gejala, atau
            kategori.
          </p>
        )}
        <div className="mt-6">
          <SearchResults results={results} />
        </div>
        {q && !results.length && (
          <div className="mt-6">
            <EmptyState
              title="Tidak menemukan hasil."
              description="Coba kata kunci lain."
            />
          </div>
        )}
      </div>
    </Container>
  );
}
