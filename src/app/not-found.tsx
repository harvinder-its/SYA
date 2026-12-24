import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-band">
      <h1>Page not found</h1>
      <p className="lead mt-6 mb-8">This page has moved or does not exist.</p>
      <Link href="/" className="btn btn-ink">
        Go to the home page
      </Link>
    </section>
  );
}
