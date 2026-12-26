import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { PartCommand } from "@/components/part-command";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { partPath } from "@/data/parts";

export function PartSearch() {
  const t = useTranslations("explore");
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="bg-background/80 text-muted-foreground backdrop-blur"
        >
          <Search />
          {t("search")}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-0">
        <PartCommand
          onSelect={(part) => {
            setIsOpen(false);
            router.push(partPath(part));
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
