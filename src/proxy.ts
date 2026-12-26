import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Pages only: no API routes, Next.js internals or files.
  matcher: "/((?!api|_next|.*\\..*).*)",
};
