import Link from "next/link";
import { Scene } from "@/components/scenes";

export default function NotFound() {
  return <div className="head"><div className="wrap head-row"><div className="head-text"><h1>That page isn’t here</h1><p className="lead">The address may have changed. Try the list of services, or start from the home page.</p><p className="actions"><Link className="btn btn-navy" href="/services">See services</Link><Link className="btn btn-quiet" href="/">Home page</Link></p></div><div className="head-art"><div className="steel"><Scene name="gate" /></div></div></div></div>;
}
