import { Car, ChevronDown, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type AssemblyId, assemblyIds } from "@/scene/close-up/assemblies";

const assemblyNames: Record<AssemblyId, string> = {
  engine: "Motor",
  drivetrain: "Şanzıman ve aktarma",
  chassis: "Fren ve süspansiyon",
  cooling: "Soğutma",
  exhaust: "Egzoz",
};

type CloseUpMenuProps = {
  current: AssemblyId | undefined;
  onOpen: (assembly: AssemblyId) => void;
  onClose: () => void;
};

/** Chooses what to look at closely, or goes back to the whole car. */
export function CloseUpMenu({ current, onOpen, onClose }: CloseUpMenuProps) {
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="bg-background/80 backdrop-blur">
            <ZoomIn />
            {current ? assemblyNames[current] : "Yakından incele"}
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
                {assemblyNames[id]}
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
          Arabaya dön
        </Button>
      )}
    </>
  );
}
