import { createMcpHandler } from "mcp-handler";
import packageJson from "../../package.json";
import { registerReadTools } from "./read-tools";
import { registerSharingTools } from "./sharing-tools";
import type { ToolContext } from "./tool-context";
import { registerWriteTools } from "./write-tools";

const INSTRUCTIONS = `The service history, issues, tasks and costs of one Mercedes-Benz W204 C180 Kompressor.
Start with get_overview. Before you add a record, check with get_records that it does not exist yet.
Link records to parts with ids from search_parts.
Dates are YYYY-MM-DD, or YYYY-MM when the day is unknown. Amounts are Turkish lira including VAT.
Write in the language of the existing records. Record only what the owner or a document says; put doubts in openQuestions.`;

/** An MCP server that can reach the records of one owner only. */
export function createRecordsHandler(context: ToolContext) {
  return createMcpHandler(
    (server) => {
      registerReadTools(server, context);
      registerWriteTools(server, context);
      registerSharingTools(server, context);
    },
    {
      serverInfo: { name: "c180-guide", version: packageJson.version },
      instructions: INSTRUCTIONS,
    },
  );
}
