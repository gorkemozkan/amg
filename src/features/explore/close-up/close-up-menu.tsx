import { Car, ChevronDown, ZoomIn } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type AssemblyId, assemblyIds } from "@/scene/close-up/assemblies";

type CloseUpMenuProps = {
  current: AssemblyId | undefined;
  onOpen: (assembly: AssemblyId) => void;
  onClose: () => void;
};

/** Chooses what to look at closely, or goes back to the whole car. */
export function CloseUpMenu({ current, onOpen, onClose }: CloseUpMenuProps) {
  const t = useTranslations("closeUp");
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="bg-background/80 backdrop-blur">
            <ZoomIn />
            {current ? t(`assemblies.${current}`) : t("open")}
            <ChevronDown className="text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuRadioGroup value={current ?? ""}>
            {assemblyIds.map((id) => (
              <DropdownMenuRadioItem
                key={id}
                value={id}
                onSelect={() => onOpen(id)}
              >
                {t(`assemblies.${id}`)}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {current && (
        <Button
          variant="outline"
          className="bg-background/80 backdrop-blur"
          onClick={onClose}
        >
          <Car />
          {t("back")}
        </Button>
      )}
    </>
  );
}
