import Link from "next/link";

export default function NotFound() {
  return <div className="wrap block prose"><h1>That page isn’t here</h1><p>The address may have changed. Try the <Link href="/services">list of services</Link> or go to the <Link href="/">home page</Link>.</p></div>;
}
