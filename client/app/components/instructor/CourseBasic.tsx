import type { ReactNode } from "react";
import type { FormState } from "@/app/(app)/instructor/editor/page";

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: string;
}

const Field = ({ label, htmlFor, children, hint }: FieldProps) => (
  <div>
    <label htmlFor={htmlFor} className="mb-2 block text-sm">
      {label}
    </label>
    {children}
    {hint && (
      <span className="mt-1 block text-xs text-secondary/45">{hint}</span>
    )}
  </div>
);

interface CourseBasicsProps {
  form: FormState;
  onChange: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

const CourseBasics = ({ form, onChange }: CourseBasicsProps) => {
  return (
    <div className="space-y-5">
      <h2 className="text-base font-medium">General information</h2>

      <Field label="Course title" htmlFor="course-title">
        <input
          id="course-title"
          type="text"
          required
          value={form.title}
          onChange={(e) => onChange("title", e.target.value)}
          placeholder="e.g. Modern Fullstack Architecture with React & Node"
          className="field-input"
        />
      </Field>

      <Field label="Course description" htmlFor="course-description">
        <textarea
          id="course-description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="Describe what students will learn, project outcomes and curriculum highlights..."
          className="field-textarea"
        />
      </Field>

      <div className=""></div>
    </div>
  );
};

export default CourseBasics;
