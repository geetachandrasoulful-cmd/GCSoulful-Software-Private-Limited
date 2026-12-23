"use client";

import { useRef, useState } from "react";
import { Field, TextInput, TextArea, Select, FileInput, FormSuccess } from "@/components/forms/fields";
import { ButtonSubmit } from "@/components/ui/button";
import { site } from "@/content/site";
import { roleFamilies } from "@/content/technologies";

const initial = {
  fullName: "",
  email: "",
  phone: "",
  role: "",
  skills: "",
  experience: "",
  location: "",
  linkedin: "",
  github: "",
  message: "",
  website: "",
};

const experienceOptions = ["Fresher", "1–2 years", "3–5 years", "6–8 years", "9–12 years", "12+ years"];

function readAsBase64(file: File): Promise<{ filename: string; content: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      const content = result.includes(",") ? result.slice(result.indexOf(",") + 1) : result;
      resolve({ filename: file.name, content });
    };
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });
}

export function CandidateForm({ defaultRole }: { defaultRole?: string }) {
  const [form, setForm] = useState({ ...initial, role: defaultRole ?? "" });
  const [resume, setResume] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const update =
    (key: keyof typeof initial) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!consent) {
      setError("Please confirm you agree to the recruitment privacy notice.");
      return;
    }
    if (resume && resume.size > 5 * 1024 * 1024) {
      setError("Resume must be 5MB or smaller.");
      return;
    }

    setStatus("submitting");

    try {
      const attachment = resume ? await readAsBase64(resume) : undefined;
      const response = await fetch("/api/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent: consent ? "yes" : "no", resume: attachment }),
      });
      const json = (await response.json()) as { ok?: boolean; emailed?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        throw new Error(json.error ?? "We could not submit your application. Please try again.");
      }
      if (json.emailed === false) {
        throw new Error(
          `We could not deliver your application right now. Please email your résumé directly to ${site.careersEmail}.`,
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
        title="Application received"
        description="Thank you for your interest in GCSoulful. Our recruitment team reviews every application and will contact you if your profile matches a current or upcoming requirement."
        onReset={() => {
          setForm({ ...initial, role: defaultRole ?? "" });
          setResume(null);
          setConsent(false);
          if (fileRef.current) fileRef.current.value = "";
          setStatus("idle");
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required>
          <TextInput id="fullName" name="fullName" value={form.fullName} onChange={update("fullName")} required autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="candidate-email" required>
          <TextInput id="candidate-email" name="email" type="email" value={form.email} onChange={update("email")} required autoComplete="email" />
        </Field>
        <Field label="Phone" htmlFor="candidate-phone">
          <TextInput id="candidate-phone" name="phone" type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" />
        </Field>
        <Field label="Experience" htmlFor="experience" required>
          <Select id="experience" name="experience" value={form.experience} onChange={update("experience")} required>
            <option value="">Select experience</option>
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Preferred role" htmlFor="role" required>
        <Select id="role" name="role" value={form.role} onChange={update("role")} required>
          <option value="">Select a role</option>
          {roleFamilies.map((family) => (
            <optgroup key={family.name} label={family.name}>
              {family.roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </optgroup>
          ))}
          <option value="Other">Other</option>
        </Select>
      </Field>

      <Field label="Key skills" htmlFor="candidate-skills" required hint="Comma-separated is fine.">
        <TextInput
          id="candidate-skills"
          name="skills"
          value={form.skills}
          onChange={update("skills")}
          placeholder="e.g. Python, LangChain, AWS, Kubernetes"
          required
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Current location" htmlFor="location">
          <TextInput id="location" name="location" value={form.location} onChange={update("location")} placeholder="City, Country" />
        </Field>
        <Field label="LinkedIn" htmlFor="linkedin">
          <TextInput id="linkedin" name="linkedin" value={form.linkedin} onChange={update("linkedin")} placeholder="linkedin.com/in/…" />
        </Field>
      </div>

      <Field label="GitHub or portfolio" htmlFor="github">
        <TextInput id="github" name="github" value={form.github} onChange={update("github")} placeholder="github.com/…" />
      </Field>

      <Field label="Resume" htmlFor="resume" hint="PDF, DOC or DOCX up to 5MB.">
        <FileInput
          id="resume"
          name="resume"
          ref={fileRef}
          accept=".pdf,.doc,.docx"
          onChange={(event) => setResume(event.target.files?.[0] ?? null)}
        />
      </Field>

      <Field label="Anything else we should know?" htmlFor="message">
        <TextArea id="message" name="message" value={form.message} onChange={update("message")} placeholder="Optional" />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="candidate-website">Website</label>
        <input id="candidate-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
      </div>

      <label className="flex items-start gap-3 text-[11.5px] leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-0.5 size-4 rounded border-line text-forest-800 focus:ring-forest-600"
        />
        <span>
          I agree to GCSoulful processing my details for recruitment purposes, as described in the{" "}
          <a href="/recruitment-privacy" className="underline decoration-gold-500 underline-offset-2">
            recruitment privacy notice
          </a>
          .
        </span>
      </label>

      {error ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
          {error}
        </p>
      ) : null}

      <div className="pt-1">
        <ButtonSubmit type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? "Submitting…" : "Submit application"}
        </ButtonSubmit>
      </div>
    </form>
  );
}
