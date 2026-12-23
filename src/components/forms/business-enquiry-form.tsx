"use client";

import { useState } from "react";
import { Field, TextInput, TextArea, Select, FormSuccess } from "@/components/forms/fields";
import { ButtonSubmit } from "@/components/ui/button";
import { site } from "@/content/site";
import { industries } from "@/content/industries";
import { services } from "@/content/services";

const initial = {
  company: "",
  contactName: "",
  email: "",
  phone: "",
  industry: "",
  service: "",
  resourceCount: "",
  skills: "",
  description: "",
  startDate: "",
  website: "",
};

export function BusinessEnquiryForm({ defaultService }: { defaultService?: string }) {
  const [form, setForm] = useState({ ...initial, service: defaultService ?? "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState("");

  const update =
    (key: keyof typeof initial) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await response.json()) as { ok?: boolean; emailed?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        throw new Error(json.error ?? "We could not send your enquiry. Please try again.");
      }
      if (json.emailed === false) {
        throw new Error(
          `We could not deliver your enquiry right now. Please email us directly at ${site.email} and we will respond within one business day.`,
        );
      }
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <FormSuccess
        title="Enquiry received"
        description="Thank you. A member of our team will respond within one business day. If the requirement is urgent, email us directly and reference your company name."
        onReset={() => {
          setForm({ ...initial, service: defaultService ?? "" });
          setStatus("idle");
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company name" htmlFor="company" required>
          <TextInput id="company" name="company" value={form.company} onChange={update("company")} required autoComplete="organization" />
        </Field>
        <Field label="Contact person" htmlFor="contactName" required>
          <TextInput id="contactName" name="contactName" value={form.contactName} onChange={update("contactName")} required autoComplete="name" />
        </Field>
        <Field label="Business email" htmlFor="email" required>
          <TextInput id="email" name="email" type="email" value={form.email} onChange={update("email")} required autoComplete="email" />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <TextInput id="phone" name="phone" type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" />
        </Field>
        <Field label="Industry" htmlFor="industry">
          <Select id="industry" name="industry" value={form.industry} onChange={update("industry")}>
            <option value="">Select an industry</option>
            {industries.map((industry) => (
              <option key={industry.slug} value={industry.shortTitle}>
                {industry.shortTitle}
              </option>
            ))}
            <option value="Other">Other</option>
          </Select>
        </Field>
        <Field label="Required service" htmlFor="service" required>
          <Select id="service" name="service" value={form.service} onChange={update("service")} required>
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.shortTitle}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </Select>
        </Field>
        <Field label="Number of resources" htmlFor="resourceCount" hint="Approximate is fine.">
          <TextInput
            id="resourceCount"
            name="resourceCount"
            value={form.resourceCount}
            onChange={update("resourceCount")}
            placeholder="e.g. 3 engineers, or 1 team"
          />
        </Field>
        <Field label="Expected start date" htmlFor="startDate">
          <TextInput id="startDate" name="startDate" type="date" value={form.startDate} onChange={update("startDate")} />
        </Field>
      </div>

      <Field label="Required skills or technology" htmlFor="skills">
        <TextInput
          id="skills"
          name="skills"
          value={form.skills}
          onChange={update("skills")}
          placeholder="e.g. Python, AWS, SAP FICO, cybersecurity"
        />
      </Field>

      <Field label="Project or requirement description" htmlFor="description" required hint="What needs to change, and by when?">
        <TextArea id="description" name="description" value={form.description} onChange={update("description")} required />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
      </div>

      {error ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11px] leading-relaxed text-ink-soft/70">
          By submitting, you agree to our{" "}
          <a href="/privacy-policy" className="underline decoration-gold-500 underline-offset-2">
            privacy policy
          </a>
          . We use your details only to respond to this enquiry.
        </p>
        <ButtonSubmit type="submit" size="lg" disabled={status === "submitting"} className="shrink-0">
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </ButtonSubmit>
      </div>
    </form>
  );
}
