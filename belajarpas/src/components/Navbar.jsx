import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Logo from './Logo.jsx'
import { ArrowRightIcon, CloseIcon, MenuIcon } from './Icons.jsx'

const navLinks = [
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'cara-kerja', label: 'Cara Kerja', href: '#cara-kerja' },
  { id: 'manfaat', label: 'Manfaat', href: '#manfaat' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-28% 0px -58% 0px' },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const handleLogoClick = () => {
    setMenuOpen(false)
    setActiveId('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-40 px-2.5 pt-2 sm:px-6 sm:pt-3">
      <div
        className={`mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-2 rounded-full px-3 transition-[background-color,border-color,box-shadow] duration-200 ease-smooth sm:h-[68px] sm:gap-3 sm:px-5 ${
          scrolled || menuOpen
            ? 'border border-border bg-surface/92 shadow-[0_8px_28px_rgb(27_46_107/0.08)] backdrop-blur-md'
            : 'border border-transparent bg-surface/80 backdrop-blur-sm'
        }`}
      >
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label="BelajarPas, kembali ke atas"
          className="shrink-0 rounded-full py-1"
        >
          <Logo />
        </Link>

        {/* Center: Fluid pill-hover nav links on tablet & desktop */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full bg-surface-subtle/90 p-1 md:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 ease-smooth lg:px-4 ${
                  isActive
                    ? 'bg-surface font-semibold text-purple shadow-[0_1px_4px_rgb(27_46_107/0.08)]'
                    : 'text-ink-secondary hover:bg-surface/80 hover:text-navy'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right: Compact CTA + mobile hamburger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            to="/kuis"
            className="btn-header group min-h-9 whitespace-nowrap px-3 text-xs min-[380px]:min-h-10 min-[380px]:px-3.5 min-[380px]:text-[13px] sm:min-h-11 sm:px-5 sm:text-sm"
          >
            <span>Mulai Kuis</span>
            <ArrowRightIcon className="hidden h-3.5 w-3.5 transition-transform duration-150 ease-smooth group-hover:translate-x-0.5 min-[380px]:inline sm:h-4 sm:w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-navy transition-colors duration-150 hover:bg-purple-option hover:text-purple md:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Floating mobile dropdown */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="animate-enter mx-auto mt-2 max-w-[1160px] rounded-2xl border border-border bg-surface/95 p-2 shadow-[0_12px_32px_rgb(27_46_107/0.1)] backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-xl px-4 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-purple-option font-semibold text-purple'
                        : 'text-navy hover:bg-surface-subtle'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
