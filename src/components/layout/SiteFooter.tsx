import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-background/40 py-12 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-foreground/55">
          © {new Date().getFullYear()} {site.name}. Built with Next.js.
        </p>
        <div className="flex gap-6 text-sm">
          <a
            href={site.social.linkedin}
            className="text-foreground/60 transition hover:text-foreground"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={site.social.github}
            className="text-foreground/60 transition hover:text-foreground"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
