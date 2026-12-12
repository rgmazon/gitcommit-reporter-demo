import { BarChart3 } from 'lucide-react';

// Plausible shared link (Site settings → Visibility), without a password so it can be embedded.
const shareUrl = (import.meta.env.VITE_PLAUSIBLE_SHARE_URL ?? '').trim();

export default function Analytics() {
  if (!/^https:\/\//.test(shareUrl)) {
    return (
      <section className="card max-w-2xl p-6">
        <span className="inline-flex rounded-lg bg-oat p-2 text-ink"><BarChart3 className="size-4" strokeWidth={1.75} aria-hidden /></span>
        <h2 className="mt-4 font-serif text-xl text-ink">Connect Plausible Analytics</h2>
        <p className="mt-2 text-sm text-ink-secondary">
          Visits, devices, browsers and locations are shown here once a Plausible shared link is set. Add your site to Plausible, create a shared link without a password, then set{' '}
          <code className="font-mono text-[0.95em]">VITE_PLAUSIBLE_DOMAIN</code> and <code className="font-mono text-[0.95em]">VITE_PLAUSIBLE_SHARE_URL</code> in <code className="font-mono text-[0.95em]">.env</code> and restart.
        </p>
      </section>
    );
  }

  const src = new URL(shareUrl);
  src.searchParams.set('embed', 'true');
  src.searchParams.set('theme', 'light');
  src.searchParams.set('background', 'transparent');
  src.searchParams.set('width', 'manual');

  return (
    <section className="card overflow-hidden p-2 sm:p-4">
      {/* shortcut: fixed height, not auto-resized by Plausible's embed.js; add that script if the page needs to fit exactly */}
      <iframe title="Site analytics" src={src.toString()} loading="lazy" className="h-[1600px] w-full border-0" />
    </section>
  );
}
