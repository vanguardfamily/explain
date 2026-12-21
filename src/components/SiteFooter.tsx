import { CONTACTS } from "@/content/guide";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink py-8 text-paper">
      <div className="container-x flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display">
          Exam<span className="text-sun">Assist</span>
        </p>
        <p className="text-paper/60">
          <a href={CONTACTS.website} target="_blank" rel="noreferrer" className="hover:text-sun">
            {CONTACTS.websiteLabel}
          </a>{" "}
          · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
