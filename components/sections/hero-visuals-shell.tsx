// Orbiting tech-icon rings (OrbitalSystem/TechOrbit) were removed from the
// hero: on real viewport widths their icons drifted over the headline and
// subheading text, and stacking them with the starfield + gradients made the
// hero read as cluttered rather than confident.
//
// This veil used to be fully opaque (#050816 -> #070d1d, alpha 1), which
// completely hid the global constellation canvas (mounted once in the root
// layout, painting behind all page content) for the entire hero -- the
// site's one signature visual moment didn't show up until a visitor
// scrolled past the fold. It is now only tinted light and a faint grid, so the
// galaxy and stars show through from the first frame.
export function HeroVisualsShell() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_65%_50%,rgba(0,217,255,0.07),transparent_70%),radial-gradient(40%_40%_at_20%_50%,rgba(167,139,250,0.06),transparent_65%)]" />
      {/* Faint grid that fades out before the next section */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
    </div>
  )
}
