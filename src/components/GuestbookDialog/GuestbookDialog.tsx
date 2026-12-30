import { useEffect, useRef, useState, type SubmitEvent, type MouseEvent } from "react";
import { EMOTICONS } from "../..";
import { getRecentGuests, signGuestbook, getTotalGuests } from "../../lib/guestbook";
import type { GuestbookEntry } from "../..";
import styles from "./GuestbookDialog.module.css";

interface GuestbookDialogProps {
  open: boolean;
  onClose: () => void;
}

const SIGNED_KEY = "guestbook-signed";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
}

export default function GuestbookDialog({ open, onClose }: GuestbookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [guests, setGuests] = useState<GuestbookEntry[]>([]);
  const [numGuests, setNumGuests] = useState(0);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [name, setName] = useState("");
  const [emoticon, setEmoticon] = useState<string>(EMOTICONS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signedAs, setSignedAs] = useState<number | null>(() => {
    const saved = localStorage.getItem(SIGNED_KEY);
    return saved ? Number(saved) : null;
  });

  // open/close the native dialog when the prop changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // load the latest guests each time the dialog opens
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoadState("loading");
    getTotalGuests()
      .then((data) => {
        if (cancelled) return;
        setNumGuests(data);
      })
      .catch(() => {
        if (!cancelled) setLoadState("error");
      });
    getRecentGuests()
      .then((data) => {
        if (cancelled) return;
        setGuests(data);
        setLoadState("ready");
      })
      .catch(() => {
        if (!cancelled) setLoadState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const entry = await signGuestbook(name, emoticon);
      setGuests((g) => [entry, ...g].slice(0, 5));
      setSignedAs(entry.visitor_number);
      localStorage.setItem(SIGNED_KEY, String(entry.visitor_number));
      setName("");
    } catch {
      setError("Couldn't sign the guestbook. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // clicking the dark backdrop closes the dialog
  function handleBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="guestbook-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="window">
        <div className="title-bar">
          <h2 id="guestbook-title" className={`title-bar-text ${styles.title}`}>guestbook.exe</h2>
          <div className="title-bar-controls">
            <button aria-label="Close" onClick={onClose} />
          </div>
        </div>

        <div className={`window-body ${styles.body}`}>
          {signedAs ? (
            <p className={styles.thanks}>Thanks for signing! You're visitor #{signedAs}.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field-row-stacked">
                <label htmlFor="guest-name">Your name</label>
                <input
                  id="guest-name"
                  type="text"
                  maxLength={24}
                  required
                  autoComplete="off"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <fieldset className={styles.emoticons}>
                <legend>Pick an emoticon</legend>
                {EMOTICONS.map((emo, i) => (
                  <div key={emo} className={styles.option}>
                    <input
                      type="radio"
                      id={`emo-${i}`}
                      name="emoticon"
                      value={emo}
                      checked={emoticon === emo}
                      onChange={() => setEmoticon(emo)}
                    />
                    <label htmlFor={`emo-${i}`}>{emo}</label>
                  </div>
                ))}
              </fieldset>

              {error && <p role="alert" className={styles.error}>{error}</p>}
            <div className={styles.signArea}>
              <button type="submit" disabled={submitting}>
                {submitting ? "Signing..." : "Sign"}
              </button>
              <p>{numGuests} have signed in!</p>
            </div>
              
            </form>
          )}

          <h3 className={styles.subheading}>Recent visitors</h3>
          <div className={`sunken-panel ${styles.tablePanel}`}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Mood</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {loadState === "loading" && (
                  <tr><td colSpan={4}>Loading...</td></tr>
                )}
                {loadState === "error" && (
                  <tr><td colSpan={4}>Couldn't load visitors.</td></tr>
                )}
                {loadState === "ready" && guests.length === 0 && (
                  <tr><td colSpan={4}>Be the first to sign!</td></tr>
                )}
                {loadState === "ready" &&
                  guests.map((g) => (
                    <tr key={g.id}>
                      <td>{g.visitor_number}</td>
                      <td>{g.name}</td>
                      <td>{g.emoticon}</td>
                      <td>{formatDate(g.created_at)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </dialog>
  );
}