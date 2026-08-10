import { toPlainText } from "@/lib/utils";

export function RichText({ value }: { value?: string }) {
  if (!value) return null;
  return (
    <div className="rich-text">
      {value
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((paragraph) => (
          <p key={paragraph}>{toPlainText(paragraph)}</p>
        ))}
    </div>
  );
}
