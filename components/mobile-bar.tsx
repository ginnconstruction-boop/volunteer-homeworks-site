"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

/** Call and price buttons that stay in reach on phones. Hidden where the page already has its own form at hand. */
export function MobileBar() {
  const path = usePathname();
  if (["/instant-estimate", "/contact"].includes(path ?? "")) return null;
  return <div className="mobile-bar"><a className="btn btn-line" href={site.tel}>Call</a><Link className="btn btn-gold" href={path === "/services/junk-removal" ? "#quote" : "/instant-estimate"}>{path === "/services/junk-removal" ? "Get a price quote" : "See prices"}</Link></div>;
}
