'use client'

import * as React from "react"
import { Moon, Sun, Menu, X } from "lucide-react"
import Image from "next/image"
import { Button } from "../ui/Button"
import { cn } from "../../utils/cn"
import { useTheme } from "../../../providers/ThemeProvider"
import { NAV_LINKS } from "./navbar.data"

export type NavbarProps = React.HTMLAttributes<HTMLElement>

export function Navbar({ className, ...props }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      <nav
        className={cn(
          "sticky top-0 z-50 w-full bg-black text-white h-[72px] lg:h-[92px] flex items-center",
          className
        )}
        style={{
          borderBottom: "1px solid",
          borderImageSource:
            "linear-gradient(90deg, rgba(36, 102, 242, 0) 0%, #2466F2 50%, rgba(36, 102, 242, 0) 100%)",
          borderImageSlice: 1,
          ...props.style,
        }}
        {...props}
      >
        <div className="container mx-auto flex h-full w-full items-center justify-between px-5 lg:px-12 relative">

          {/* Left: Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            {isDark ? (
              <Image
                src="/assets/images/logo.svg"
                alt="PPA Logo"
                width={100}
                height={100}
                className="object-contain w-auto h-auto max-h-[48px] lg:max-h-[60px]"
                priority
              />
            ) : (
              <>
                <Image
                  src="/assets/icons/logo-light.svg"
                  alt="PPA Symbol"
                  width={40}
                  height={40}
                  className="object-contain w-auto h-auto max-h-[34px] lg:max-h-[40px]"
                  priority
                />
                <Image
                  src="/assets/icons/ppa-wordmark-light.svg"
                  alt="PPA"
                  width={44}
                  height={22}
                  className="object-contain w-auto h-auto max-h-[20px] lg:max-h-[24px]"
                  priority
                />
              </>
            )}
          </div>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-white/80 hover:text-white transition-colors text-[15px] no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Controls & CTA */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <div
              role="button"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              onClick={toggleTheme}
              className="flex items-center bg-[#151515] rounded-full p-1 cursor-pointer w-[72px] h-[38px] relative select-none"
            >
              {/* Moon icon — active when dark */}
              <div className={cn("flex-1 flex justify-center z-10 transition-colors duration-200", isDark ? "text-white" : "text-white/30")}>
                <Moon className="h-4 w-4" fill={isDark ? 'currentColor' : 'none'} />
              </div>
              {/* Sun icon — active when light */}
              <div className={cn("flex-1 flex justify-center z-10 transition-colors duration-200", !isDark ? "text-yellow-400" : "text-white/30")}>
                <Sun className="h-4 w-4" fill={!isDark ? 'currentColor' : 'none'} />
              </div>
              {/* Sliding pill indicator */}
              <div
                className="absolute w-[32px] h-[32px] bg-[#262626] rounded-full pointer-events-none shadow-sm transition-transform duration-300 ease-in-out"
                style={{ transform: isDark ? 'translateX(3px)' : 'translateX(37px)' }}
              />
            </div>

            {/* Desktop Enrollment Button */}
            <Button
              variant="default"
              className="navbar-enroll-btn hidden lg:inline-flex rounded-full bg-primary text-white hover:bg-primary/90 font-semibold px-7 h-11 text-[15px] transition-transform hover:scale-105"
            >
              Enroll now
            </Button>

            {/* Mobile Hamburger Menu */}
            <button
              className="lg:hidden text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] z-40 bg-black/95 backdrop-blur-md flex flex-col px-6 pt-8 pb-12 gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-left text-white/80 text-[18px] font-medium hover:text-white transition-colors py-2 border-b border-white/5 no-underline"
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="default"
            className="navbar-enroll-btn mt-4 w-full rounded-full bg-primary text-white font-semibold h-12 text-[16px]"
            onClick={() => setMobileOpen(false)}
          >
            Enroll now
          </Button>
        </div>
      )}
    </>
  )
}
