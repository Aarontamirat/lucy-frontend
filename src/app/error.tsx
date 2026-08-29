"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="shell py-24">
      <p className="eyebrow">Service update</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-(--ink)">
        We could not load this page.
      </h1>
      <p className="mt-4 max-w-lg leading-7 text-(--ink-muted)">
        Please refresh the page or try again shortly.
      </p>
      <Button className="mt-7" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
