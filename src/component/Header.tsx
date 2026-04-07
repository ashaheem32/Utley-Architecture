'use client';

export default function Header() {

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-full mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="/#hero" className="text-lg font-bold text-foreground hover:opacity-70 transition-opacity">
          Utley
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-12 items-center">
          <a
            href="/#projects"
            className="text-xs uppercase tracking-widest text-foreground hover:opacity-60 transition-opacity"
          >
            Projects
          </a>
          <a
            href="/#upcoming"
            className="text-xs uppercase tracking-widest text-foreground hover:opacity-60 transition-opacity"
          >
            Upcoming
          </a>
          <a
            href="/#services"
            className="text-xs uppercase tracking-widest text-foreground hover:opacity-60 transition-opacity"
          >
            Services
          </a>
          <a
            href="/#studio"
            className="text-xs uppercase tracking-widest text-foreground hover:opacity-60 transition-opacity"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
