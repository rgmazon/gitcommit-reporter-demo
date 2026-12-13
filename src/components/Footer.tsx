export default function Footer() {
  return (
    <footer className="border-t border-line px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-1 text-xs text-ink-tertiary sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} GitCommit Reporter</p>
        <p>Read-only dashboard · Reports are written to Google Sheets by Zapier</p>
      </div>
    </footer>
  );
}
