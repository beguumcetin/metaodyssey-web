/**
 * Bilingual text. Both languages are rendered; CSS hides the inactive one
 * based on <html data-lang>, so switching language needs no re-render.
 */
export function Bi({ tr, en }: { tr: React.ReactNode; en: React.ReactNode }) {
  return (
    <>
      <span className="tr">{tr}</span>
      <span className="en">{en}</span>
    </>
  );
}
