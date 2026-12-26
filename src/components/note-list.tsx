import { cn } from "@/lib/utils";

type NoteListProps = { title: string; notes: string[]; ordered?: boolean };

export function NoteList({ title, notes, ordered = false }: NoteListProps) {
  if (notes.length === 0) return null;
  const List = ordered ? "ol" : "ul";

  return (
    <div>
      <h3 className="font-medium text-sm">{title}</h3>
      <List
        className={cn(
          "mt-2 max-w-prose space-y-1.5 pl-4 text-muted-foreground text-sm",
          ordered ? "list-decimal" : "list-disc",
        )}
      >
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </List>
    </div>
  );
}
