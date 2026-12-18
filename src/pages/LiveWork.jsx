// الشغل الحي — the live work board.
//
// The board is a self-contained page of its own (public/live-work/index.html, with its
// own CSS, script and data). It is embedded as it is rather than rebuilt as a React
// page: the app's global CSS cannot reach into a separate document, and the board's
// script cannot reach the app. The route only gives it the whole screen, safe areas
// included, with no header, nav or browser chrome around it.
export default function LiveWork() {
  return (
    <div
      className="fixed inset-0 z-40 bg-white dark:bg-slate-900"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <iframe
        src="/live-work/index.html"
        title="الشغل الحي"
        className="h-full w-full border-0"
        allow="clipboard-write"
      />
    </div>
  );
}
