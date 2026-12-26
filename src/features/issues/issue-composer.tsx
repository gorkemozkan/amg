import { CircleCheck, CircleDot } from "lucide-react";
import { useTranslations } from "next-intl";
import { type FormEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { updateIssue } from "@/data/actions";
import type { Issue } from "@/data/schema";
import { today } from "@/lib/today";

/** Adds to the timeline, and closes the issue like on GitHub. */
export function IssueComposer({ issue }: { issue: Issue }) {
  const t = useTranslations("issues");
  const textId = useId();
  const [text, setText] = useState("");
  const [date, setDate] = useState(today);
  const isResolved = issue.status === "resolved";

  /** What is written goes along with a change of status. */
  const save = (change: Partial<Issue> = {}) => {
    const event = { date: date || today(), text: text.trim() };
    updateIssue(issue.id, ({ events }) => ({
      ...change,
      events: event.text ? [event, ...events] : events,
    }));
    setText("");
    setDate(today());
  };
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    save();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border-t pt-6">
      <label htmlFor={textId} className="font-medium">
        {t("addToTimeline")}
      </label>
      <Textarea
        id={textId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={t("eventPlaceholder")}
        className="mt-3 min-h-24"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-label={t("eventDate")}
          className="mr-auto w-auto"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => save({ status: isResolved ? "open" : "resolved" })}
        >
          {isResolved ? (
            <CircleDot className="text-status-serviced" />
          ) : (
            <CircleCheck className="text-status-monitoring" />
          )}
          {t(isResolved ? "reopen" : "resolve")}
        </Button>
        <Button type="submit" disabled={!text.trim()}>
          {t("addEvent")}
        </Button>
      </div>
    </form>
  );
}
