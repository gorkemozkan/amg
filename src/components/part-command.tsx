import { useTranslations } from "next-intl";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { type Part, partsOfSystem, systems } from "@/data/parts";
import { useText } from "@/i18n/text";

/** Ignores case and accents, so "sanziman" finds "Şanzıman". */
function toSearchable(text: string): string {
  return text
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ı", "i");
}

/** Plain matching; the default fuzzy match is too loose. */
function matchesSearch(_id: string, search: string, keywords: string[] = []) {
  const text = toSearchable(keywords.join(" "));
  return text.includes(toSearchable(search.trim())) ? 1 : 0;
}

type PartCommandProps = {
  onSelect: (part: Part) => void;
  /** Marks parts with a check when several can be chosen. */
  isSelected?: (part: Part) => boolean;
};

/** Searchable list of every part, by name in any language or part number. */
export function PartCommand({ onSelect, isSelected }: PartCommandProps) {
  const t = useTranslations("form");
  const text = useText();
  return (
    <Command filter={matchesSearch}>
      <CommandInput placeholder={t("partSearchPlaceholder")} />
      <CommandList>
        <CommandEmpty>{t("noPartFound")}</CommandEmpty>
        {systems.map((system) => (
          <CommandGroup key={system.id} heading={text(system.name)}>
            {partsOfSystem(system.id).map((part) => (
              <CommandItem
                key={part.id}
                value={part.id}
                keywords={[
                  ...Object.values(part.name),
                  ...Object.values(system.name),
                  ...(part.specs ?? []).map((spec) => text(spec.value)),
                ]}
                data-checked={isSelected?.(part)}
                onSelect={() => onSelect(part)}
              >
                {text(part.name)}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  );
}
