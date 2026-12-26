import { useTranslations } from "next-intl";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/confirm-button";
import { CopyField } from "@/components/copy-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  type Agent,
  createAgent,
  deleteAgent,
  listAgents,
} from "@/data/account/agent-tokens";
import { useFormat } from "@/lib/format";

/** Hands out and withdraws the keys agents use for the MCP server. */
export function AgentsDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations("agents");
  const [agents, setAgents] = useState<Agent[]>([]);
  const [newKey, setNewKey] = useState<string>();

  const reportFailure = useCallback(() => {
    toast.error(t("failed"));
  }, [t]);
  const refresh = useCallback(
    () => listAgents().then(setAgents, reportFailure),
    [reportFailure],
  );
  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name")).trim();
    if (!name) return;
    setNewKey(await createAgent(name));
    form.reset();
    await refresh();
  };
  const remove = async (id: string) => {
    await deleteAgent(id);
    await refresh();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("hint")}</DialogDescription>
        </DialogHeader>
        {newKey && <NewKey agentKey={newKey} />}
        <AgentList
          agents={agents}
          onRemove={(id) => remove(id).catch(reportFailure)}
        />
        <form
          onSubmit={(event) => create(event).catch(reportFailure)}
          className="space-y-3"
        >
          <Field>
            <FieldLabel htmlFor="agent-name">{t("name")}</FieldLabel>
            <div className="flex gap-2">
              <Input
                id="agent-name"
                name="name"
                maxLength={60}
                placeholder={t("namePlaceholder")}
                autoComplete="off"
                required
              />
              <Button type="submit">{t("create")}</Button>
            </div>
          </Field>
          <p className="text-muted-foreground text-sm">{t("warning")}</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function NewKey({ agentKey }: { agentKey: string }) {
  const t = useTranslations("agents");
  const address = `${window.location.origin}/api/mcp`;
  const command = `claude mcp add --transport http forged ${address} --header "Authorization: Bearer ${agentKey}"`;

  return (
    <div className="space-y-3 rounded-lg border p-3">
      <p className="text-sm">{t("ready")}</p>
      <CopyField label={t("command")} value={command} />
      <CopyField label={t("address")} value={address} />
      <CopyField label={t("key")} value={agentKey} />
    </div>
  );
}

type AgentListProps = { agents: Agent[]; onRemove: (id: string) => void };

function AgentList({ agents, onRemove }: AgentListProps) {
  const t = useTranslations("agents");
  const format = useFormat();
  if (agents.length === 0) return null;

  return (
    <ul className="divide-y rounded-lg border text-sm">
      {agents.map(({ id, name, last_used_at }) => (
        <li key={id} className="flex items-center gap-3 px-3 py-2">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{name}</p>
            <p className="text-muted-foreground text-xs">
              {last_used_at
                ? t("lastUsed", {
                    date: format.date(last_used_at.slice(0, 10)),
                  })
                : t("neverUsed")}
            </p>
          </div>
          <ConfirmButton
            label={t("remove")}
            title={t("removeTitle", { name })}
            description={t("removeDescription")}
            onConfirm={() => onRemove(id)}
          />
        </li>
      ))}
    </ul>
  );
}
