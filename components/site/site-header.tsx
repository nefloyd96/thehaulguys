'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Heart, MapPin, Menu, Phone, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '@/lib/site'
import { SERVICES } from '@/lib/services'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="bg-navy-deep text-white">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs font-medium sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-red-400" aria-hidden="true" />
            Serving Springfield, MO &amp; 50-Mile Radius
          </span>
          <span className="hidden text-white/40 sm:inline" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Heart className="size-4 text-red-400" aria-hidden="true" />
            5% Profits Donated Locally
          </span>
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href)
                const linkClass = cn(
                  'inline-flex min-h-12 items-center gap-1 rounded-md px-4 text-sm font-semibold transition-colors hover:bg-surface hover:text-navy',
                  active ? 'text-brand' : 'text-slate-700',
                )

                if (link.href !== '/services') {
                  return (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass} aria-current={active ? 'page' : undefined}>
                        {link.label}
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={link.href} className="group relative">
                    <Link href={link.href} className={linkClass} aria-current={active ? 'page' : undefined}>
                      {link.label}
                      <ChevronDown
                        className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                    <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="w-80 rounded-xl border border-border bg-white p-2 shadow-xl">
                        {SERVICES.map((s) => {
                          const Icon = s.icon
                          const subActive = pathname === `/services/${s.slug}`
                          return (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                aria-current={subActive ? 'page' : undefined}
                                className={cn(
                                  'flex min-h-12 items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-surface',
                                  subActive ? 'text-brand' : 'text-navy',
                                )}
                              >
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-navy">
                                  <Icon className="size-4" aria-hidden="true" />
                                </span>
                                {s.navLabel}
                              </Link>
                            </li>
                          )
                        })}
                        <li className="mt-1 border-t border-border pt-1">
                          <Link
                            href="/services"
                            className="flex min-h-11 items-center rounded-lg px-3 text-sm font-bold text-brand hover:bg-surface"
                          >
                            View all services &rarr;
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="hidden min-h-12 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-hover sm:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {SITE.phone}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-12 items-center justify-center rounded-lg text-navy hover:bg-surface lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/60 animate-in fade-in"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            tabIndex={-1}
          />
          <div
            id="mobile-drawer"
            className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl animate-in slide-in-from-right"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-12 items-center justify-center rounded-lg text-navy hover:bg-surface"
                aria-label="Close menu"
                autoFocus
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-4">
              <ul className="flex flex-col gap-1">
                <li>
                  <Link
                    href="/"
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center rounded-lg px-4 text-lg font-semibold hover:bg-surface',
                      pathname === '/' ? 'text-brand' : 'text-navy',
                    )}
                  >
                    Home
                  </Link>
                </li>
                {NAV_LINKS.map((link) => {
                  const active = isActive(pathname, link.href)
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={pathname === link.href ? 'page' : undefined}
                        className={cn(
                          'flex min-h-12 items-center rounded-lg px-4 text-lg font-semibold hover:bg-surface',
                          active ? 'text-brand' : 'text-navy',
                        )}
                      >
                        {link.label}
                      </Link>
                      {link.href === '/services' && (
                        <ul className="mb-2 ml-4 flex flex-col border-l-2 border-accent pl-2">
                          {SERVICES.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                aria-current={pathname === `/services/${s.slug}` ? 'page' : undefined}
                                className={cn(
                                  'flex min-h-11 items-center rounded-lg px-3 text-base font-medium hover:bg-surface',
                                  pathname === `/services/${s.slug}` ? 'text-brand' : 'text-slate-600',
                                )}
                              >
                                {s.navLabel}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="border-t border-border p-4">
              <a
                href={SITE.phoneHref}
                className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand text-base font-bold text-white hover:bg-brand-hover"
              >
                <Phone className="size-5" aria-hidden="true" />
                Call {SITE.phone}
              </a>
              <p className="mt-3 text-center text-sm text-muted-foreground">{SITE.area}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
