// The arch pattern from the salon wallpaper, drawn in the brand blue.
function Wallpaper() {
  const pill = (x, light) =>
    [0, 8, 16].map((d) => (
      <rect
        key={`${x}-${d}`}
        x={x + d}
        y={10 + d}
        width={60 - 2 * d}
        height={120 - 2 * d}
        rx={30 - d}
        fill={light && d === 0 ? "#e8edfb" : "none"}
        stroke={light ? "#0b2a8f" : "#5d78cf"}
        strokeWidth="3"
      />
    ));
  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
      <defs>
        <pattern id="wallpaper" width="140" height="140" patternUnits="userSpaceOnUse">
          {pill(5, false)}
          {pill(75, true)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wallpaper)" />
    </svg>
  );
}

// Shared two-panel layout for login and register.
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="grid md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand md:block">
        <Wallpaper />
        <div className="absolute inset-x-5 bottom-5 max-w-[420px] rounded-3xl bg-white p-6">
          <p className="display text-[26px] leading-tight">Track your orders and check out faster.</p>
        </div>
      </div>

      <div className="flex justify-center px-5 py-12 sm:py-[72px]">
        <div className="w-full max-w-[440px]">
          <h1 className="h-page">{title}</h1>
          {subtitle && <p className="mt-3 text-slate-700">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6">{footer}</div>}
        </div>
      </div>
    </main>
  );
}
