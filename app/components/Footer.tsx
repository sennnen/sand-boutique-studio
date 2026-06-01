import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-sand-deep/30 bg-warm px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <Logo />
        <p className="font-body text-sm text-ink-muted">© {new Date().getFullYear()} SAND Studio. All rights reserved.</p>
        <a href="mailto:hello@sandstudio.com" className="font-display text-sm tracking-wide text-aegean hover:text-teal">hello@sandstudio.com</a>
      </div>
    </footer>
  );
}
