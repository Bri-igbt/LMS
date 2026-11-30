import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
  PhoneIcon,
} from "lucide-react";

const linkGroups = [
  {
    title: "Learn",
    links: [
      { label: "Browse courses", href: "/courses" },
      { label: "My learning", href: "/my-learning" },
      { label: "Become an instructor", href: "/instructor" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];

const socials = [
  { label: "X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
];

const Footer = () => {
  return (
    <footer className="w-full bg-secondary/100 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-16 lg:px-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-10 text-white md:flex md:items-center md:justify-between md:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative max-w-xl">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Your next skill is one lesson away.
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Join learners building real skills from expert instructors, at
              their own pace.
            </p>
          </div>
          <Link
            href="/courses"
            className="group relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 md:mt-0"
          >
            Start learning
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-3 text-2xl font-medium text-white"
            >
              <Image
                src="/logo.svg"
                alt="GreatSkills logo"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span>GreatSkills</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Learn in-demand skills at your own pace. Explore courses from
              experienced instructors, track your progress, and grow your
              career, all in one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-300 transition hover:border-white/40 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                {group.title}
              </h3>
              <ul className="space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+2348117862013"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <PhoneIcon className="size-4 text-primary" />
                  +234 (811) 786 2013
                </a>
              </li>
              <li>
                <a
                  href="bright.c.official@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MailIcon className="size-4 text-primary" />
                  bright.c.official@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-2 py-6 text-xs md:flex-row md:text-sm">
          <p>© {new Date().getFullYear()} GreatSkills. All rights reserved.</p>
          <p className="text-zinc-500">Built for curious minds.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
