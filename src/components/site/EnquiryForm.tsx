import { CheckCircle2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  COURSE_OPTIONS,
  DESTINATION_OPTIONS,
  EMPTY_ENQUIRY,
  MESSAGE_MAX_LENGTH,
  PREFILL_EVENT,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryPrefill,
  type EnquiryValues,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const controlClass =
  "mt-2 block h-12 w-full rounded-md border border-input bg-surface px-4 text-[0.95rem] text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-royal/50 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15";

type FieldProps = {
  label: string;
  error: string | undefined;
  optional?: boolean;
  className?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
};

function Field({ label, error, optional = false, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
        {optional ? (
          <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>
        ) : null}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // "Learn More" links elsewhere on the page pre-select a course or destination.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<EnquiryPrefill>).detail;
      setSentTo(null);
      setValues((current) => ({
        ...current,
        ...(detail.course ? { course: detail.course } : {}),
        ...(detail.destination ? { destination: detail.destination } : {}),
      }));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    if (sentTo) successRef.current?.focus();
  }, [sentTo]);

  const update = (field: keyof EnquiryValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    // Front-end demo only: nothing is sent or stored.
    setSentTo(values.fullName.trim().split(/\s+/)[0] ?? "");
    setValues(EMPTY_ENQUIRY);
  };

  if (sentTo !== null) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex h-full min-h-[28rem] flex-col items-center justify-center rounded-lg border bg-surface p-8 text-center shadow-card sm:p-12"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-navy text-gold">
          <CheckCircle2 className="size-8" strokeWidth={1.5} />
        </span>
        <h3 className="mt-7 text-3xl">Thank you, {sentTo}.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          Your enquiry looks good. A counsellor would normally contact you within one working day
          to arrange your free session.
        </p>
        <p className="mt-4 max-w-md rounded-md bg-secondary px-4 py-3 text-sm text-foreground">
          This is a portfolio demo, so your details were not sent or stored anywhere.
        </p>
        <Button variant="outline" size="xl" className="mt-8" onClick={() => setSentTo(null)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="enquiry-title"
      className="rounded-lg border bg-surface p-6 shadow-card sm:p-10"
    >
      <h3 id="enquiry-title" className="text-2xl sm:text-3xl">
        Book your free counselling session
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us a little about your plans. It takes about a minute.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName} className="sm:col-span-2">
          {(props) => (
            <input
              {...props}
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={values.fullName}
              onChange={(event) => update("fullName", event.target.value)}
              className={controlClass}
            />
          )}
        </Field>

        <Field label="Phone Number" error={errors.phone}>
          {(props) => (
            <input
              {...props}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
              className={controlClass}
            />
          )}
        </Field>

        <Field label="Email" error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              className={controlClass}
            />
          )}
        </Field>

        <Field label="Interested Course" error={errors.course}>
          {(props) => (
            <select
              {...props}
              value={values.course}
              onChange={(event) => update("course", event.target.value)}
              className={cn(controlClass, !values.course && "text-muted-foreground")}
            >
              <option value="">Select a course</option>
              {COURSE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Preferred Study Destination" error={errors.destination}>
          {(props) => (
            <select
              {...props}
              value={values.destination}
              onChange={(event) => update("destination", event.target.value)}
              className={cn(controlClass, !values.destination && "text-muted-foreground")}
            >
              <option value="">Select a destination</option>
              {DESTINATION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Message" optional error={errors.message} className="sm:col-span-2">
          {(props) => (
            <textarea
              {...props}
              rows={4}
              maxLength={MESSAGE_MAX_LENGTH}
              placeholder="Your target score, intake or any questions"
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              className={cn(controlClass, "h-auto resize-y py-3")}
            />
          )}
        </Field>
      </div>

      <Button type="submit" variant="navy" size="xl" className="mt-8 w-full sm:w-auto">
        Request Free Counselling
      </Button>
      <p className="mt-4 text-xs text-muted-foreground">
        Demo form for a portfolio concept — nothing you enter is sent or stored.
      </p>
    </form>
  );
}
