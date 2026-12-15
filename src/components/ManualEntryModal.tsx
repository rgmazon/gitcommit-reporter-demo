import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { REVIEW_STATUSES, type CommitReport } from '../types/commit.ts';
import { addManual, sameCommit } from '../lib/manualEntries.ts';

interface Props {
  reports: CommitReport[]; // to reject duplicates and suggest existing values
  onSaved: (report: CommitReport) => void;
  onClose: () => void;
}

const input =
  'mt-1 w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:border-ink-muted';
const button = 'rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ease-out';
const notBlank = '.*\\S.*';

function Label({ text, wide, children }: { text: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`text-xs font-medium text-ink-muted ${wide ? 'sm:col-span-2' : ''}`}>
      {text}
      {children}
    </label>
  );
}

export default function ManualEntryModal({ reports, onSaved, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState('');
  // The native modal dialog traps focus, closes on Escape and returns focus afterwards.
  useEffect(() => dialog.current?.showModal(), []);

  const suggestions = (id: string, values: string[]) => (
    <datalist id={id}>
      {[...new Set(values.filter(Boolean))].map((v) => <option key={v} value={v} />)}
    </datalist>
  );

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget)) as unknown as CommitReport;
    const hash = fields.commitHash.trim();
    if (reports.some((r) => sameCommit(r.commitHash, hash))) return setError('A report for this commit already exists.');
    try {
      onSaved(addManual({ ...fields, timestamp: new Date(fields.timestamp).toISOString() }));
    } catch {
      setError('This browser could not save the report. Copy your text before closing the form.');
    }
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="manual-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-line bg-ivory text-ink backdrop:bg-black/40"
    >
      <form onSubmit={submit} className="grid gap-4 p-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <h2 id="manual-title" className="font-serif text-2xl">Add Report Manually</h2>
          <p className="mt-1 text-sm text-ink-tertiary">Saved in this browser only. It is not sent to the spreadsheet.</p>
        </div>

        <Label text="Developer *"><input name="developer" required pattern={notBlank} list="developers" className={input} /></Label>
        <Label text="Repository *"><input name="repository" required pattern={notBlank} list="repositories" className={input} /></Label>
        <Label text="Branch"><input name="branch" className={input} /></Label>
        <Label text="Commit Hash * (7 to 40 characters)"><input name="commitHash" required pattern="\s*[0-9a-fA-F]{7,40}\s*" className={`${input} font-mono`} /></Label>
        <Label text="Commit Message *" wide><input name="commitMessage" required pattern={notBlank} className={input} /></Label>
        <Label text="Commit URL" wide><input name="commitUrl" type="url" pattern="https?://.*" className={input} /></Label>
        <Label text="Date and Time *"><input name="timestamp" type="datetime-local" required defaultValue={new Date().toLocaleString('sv').slice(0, 16).replace(' ', 'T')} className={input} /></Label>
        <Label text="Category"><input name="category" list="categories" className={input} /></Label>
        <Label text="Report Summary" wide><textarea name="aiSummary" rows={3} className={input} /></Label>
        <Label text="Review Suggestions" wide><textarea name="reviewSuggestions" rows={2} className={input} /></Label>
        <Label text="Review Status">
          <select name="reviewStatus" className={input}>
            {REVIEW_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Label>

        {suggestions('developers', reports.map((r) => r.developer))}
        {suggestions('repositories', reports.map((r) => r.repository))}
        {suggestions('categories', reports.map((r) => r.category))}

        {error && <p role="alert" className="rounded-lg bg-coral/40 p-3 text-sm text-on-coral sm:col-span-2">{error}</p>}
        <div className="flex justify-end gap-3 sm:col-span-2">
          <button type="button" onClick={onClose} className={`${button} border border-line-strong bg-surface hover:bg-ivory-medium`}>Cancel</button>
          <button type="submit" className={`${button} bg-ink text-ivory hover:bg-ink-secondary`}>Save report</button>
        </div>
      </form>
    </dialog>
  );
}
