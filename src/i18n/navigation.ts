import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Unlike the one from Next.js, this never shows the hidden language segment. */
export const { usePathname } = createNavigation(routing);
