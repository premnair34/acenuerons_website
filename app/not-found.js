import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow eyebrow-bar">Page not found</p>
        <h1 className="h1">This page doesn&apos;t exist.</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
