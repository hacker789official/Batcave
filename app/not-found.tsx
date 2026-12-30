import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container case-page">
        <p className="eyebrow">Page not found</p>
        <h1 className="not-found-title">That project file is still off the map.</h1>
        <p className="not-found-copy">The link may have changed. Return to the Batcave project index to keep exploring.</p>
        <Link className="button button--cyan" href="/#projects">
          <ArrowLeft aria-hidden="true" size={16} /> Back to the projects
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
