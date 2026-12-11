import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

interface EditorHeaderProps {
  isEdit: boolean;
  submitting: boolean;
  onSubmit: any;
}

const EditorHeader = ({ isEdit, submitting, onSubmit }: EditorHeaderProps) => {
  return (
    <header className="bg-white border-b border-zinc-200 sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/instructor"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 hover:text-secondary transition"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </Link>
          <span className="text-secondary/20">/</span>
          <h1 className="text-xs font-medium truncate">
            {isEdit ? "Edit Course & Curriculum" : "Create New Course"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/instructor" className="btn-cancel">
            Cancel
          </Link>

          <button
            type="button"
            className="btn-save"
            onClick={onSubmit}
            disabled={submitting}
          >
            {submitting
              ? "Saving"
              : isEdit
              ? "Save Changes"
              : "Publish Courses"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default EditorHeader;
