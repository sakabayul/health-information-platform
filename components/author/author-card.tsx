import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Author } from "@/models/author";

export function AuthorCard({ author }: { author: Author }) {
  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center gap-3">
        <Avatar>
          <AvatarFallback>
            {author.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-base">{author.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        {author.role}
      </CardContent>
    </Card>
  );
}
