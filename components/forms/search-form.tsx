import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";



export default async function SearchForm({
  ariaLabel,
  placeholder,
}: {
  ariaLabel: string;
  placeholder: string;
}) {
  return (
    <form
      action="/search"
      className="mt-5 flex items-center max-w-xl gap-2 rounded-lg border border-[#cfe0d9] bg-white/90 p-2 shadow-sm backdrop-blur-sm"
    >
      <Search className="ml-3 size-4 shrink-0 text-primary" />
      <Input
        name="q"
        aria-label={ariaLabel}
        placeholder={placeholder}
        className="border-0 bg-transparent shadow-none focus-visible:ring-0"
      />
      <Button type="submit" size="lg">
        Cari
      </Button>
    </form>
  );
}
