import type { ReactNode } from "react";
import type { FormState } from "@/app/types/course"; 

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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="Course Category" htmlFor="course-category">
          <input
            type="text"
            id="course-category"
            required
            value={form.category}
            onChange={(e) => onChange("category", e.target.value)}
            placeholder="e.g. Design, Mobile Development, AI"
            className="field-input-sm"
          />
        </Field>

        <Field label="Level" htmlFor="Level">
          <select
            value={form.level}
            onChange={(e) =>
              onChange("level", e.target.value as FormState["level"])
            }
            className="field-select"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </Field>

        <Field
          label="Price (NGN)"
          hint="Set to 0 to offer for free"
          htmlFor="Price"
        >
          <input
            type="number"
            min={0}
            step={0.01}
            value={form.price}
            onChange={(e) => onChange("price", e.target.value)}
            placeholder="0 for Free"
            className="field-select"
          />
        </Field>
      </div>
    </div>
  );
};

export default CourseBasics;
