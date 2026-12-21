"use client";

import { useState } from "react";
import { Alert } from "@/msingi/alert";
import { Button } from "@/msingi/button";
import { Checkbox } from "@/msingi/checkbox";
import { Switch } from "@/msingi/switch";
import { TextInput } from "@/msingi/text-input";

/** Text input: checks the email when you leave the field, not while you type. */
export function EmailDemo() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);

  const check = (v: string) =>
    !v.trim()
      ? "Enter your email address"
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? undefined
        : "Enter a full email address, like name@example.com";

  return (
    <form
      noValidate
      className="w-full max-w-sm space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const problem = check(email);
        setError(problem);
        setSent(!problem);
        if (problem) document.getElementById("demo-email")?.focus();
      }}
    >
      <TextInput
        id="demo-email"
        label="Email"
        helperText="We'll send the receipt here."
        type="email"
        autoComplete="email"
        value={email}
        error={error}
        onChange={(e) => {
          setEmail(e.target.value);
          setSent(false);
          // Once there's an error, clear it as soon as the address is right.
          if (error) setError(check(e.target.value));
        }}
        onBlur={() => email && setError(check(email))}
      />
      <Button type="submit">Send receipt</Button>
      {sent && <p className="text-sm text-muted-foreground">Sent to {email}.</p>}
    </form>
  );
}

/** Checkbox: a single box that must be ticked. */
export function TermsDemo() {
  const [agreed, setAgreed] = useState(false);
  // Starts as if Continue was pressed, so the error is visible straight away.
  const [tried, setTried] = useState(true);
  const [done, setDone] = useState(false);
  return (
    <form
      noValidate
      className="w-full max-w-sm space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        setDone(agreed);
      }}
    >
      <Checkbox
        label="I agree to the terms"
        checked={agreed}
        onChange={(e) => {
          setAgreed(e.target.checked);
          setDone(false);
        }}
        error={tried && !agreed ? "Tick the box to agree to the terms" : undefined}
      />
      <Button type="submit">Continue</Button>
      {done && <p className="text-sm text-muted-foreground">Thanks, you can continue.</p>}
    </form>
  );
}

/** Switch: the change happens straight away, and the page says so. */
export function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <div className="w-full max-w-sm space-y-3">
      <Switch
        label="Email notifications"
        helperText="Get an email when someone shares an item with you."
        checked={on}
        onCheckedChange={setOn}
      />
      <p className="text-sm text-muted-foreground">Notifications are {on ? "on" : "off"}.</p>
    </div>
  );
}

/** Alert: an error that appears after something fails, with a way to fix it. */
export function AlertRetryDemo() {
  // Starts failed, so the alert is visible without pressing anything.
  const [failed, setFailed] = useState(true);
  return (
    <div className="w-full max-w-md space-y-4">
      <Button variant="outlined" onClick={() => setFailed(true)} disabled={failed}>
        Save changes
      </Button>
      {failed && (
        <Alert
          tone="error"
          title="Changes not saved"
          action={
            <Button size="sm" onClick={() => setFailed(false)}>
              Try again
            </Button>
          }
        >
          The connection dropped. Your changes are still here; try again in a moment.
        </Alert>
      )}
    </div>
  );
}
