import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-(--ink)">
        This page is not available.
      </h1>
      <Link
        href="/"
        className="mt-7 inline-flex rounded-full bg-(--action) px-5 py-3 text-sm font-bold dark:text-white text-(--ink)">
        Return home
      </Link>
    </div>
  );
}
