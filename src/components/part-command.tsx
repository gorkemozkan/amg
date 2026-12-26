import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { type Part, partsOfSystem, systems } from "@/data/parts";

/** Plain matching with Turkish casing; the default fuzzy match is too loose. */
function matchesSearch(_id: string, search: string, keywords: string[] = []) {
  const text = keywords.join(" ").toLocaleLowerCase("tr");
  return text.includes(search.trim().toLocaleLowerCase("tr")) ? 1 : 0;
}

type PartCommandProps = {
  onSelect: (part: Part) => void;
  /** Marks parts with a check when several can be chosen. */
  isSelected?: (part: Part) => boolean;
};

/** Searchable list of every part, by name or part number. */
export function PartCommand({ onSelect, isSelected }: PartCommandProps) {
  return (
    <Command filter={matchesSearch}>
      <CommandInput placeholder="Parça adı veya numarası" />
      <CommandList>
        <CommandEmpty>Aramana uyan parça yok.</CommandEmpty>
        {systems.map((system) => (
          <CommandGroup key={system.id} heading={system.name}>
            {partsOfSystem(system.id).map((part) => (
              <CommandItem
                key={part.id}
                value={part.id}
                keywords={[
                  part.name,
                  part.nameEn,
                  system.name,
                  ...(part.specs ?? []).map((spec) => spec.value),
                ]}
                data-checked={isSelected?.(part)}
                onSelect={() => onSelect(part)}
              >
                {part.name}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  );
}
