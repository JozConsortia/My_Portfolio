import type { SVGProps } from 'react'
import { socials, type SocialIconName } from '../data/profile'
import { GithubIcon, InstagramIcon, LinkedinIcon, TiktokIcon } from './Icons'

const ICONS = { linkedin: LinkedinIcon, github: GithubIcon, instagram: InstagramIcon, tiktok: TiktokIcon }

export function SocialIcon({ icon, ...props }: { icon: SocialIconName } & SVGProps<SVGSVGElement>) {
  const Icon = ICONS[icon]
  return <Icon {...props} />
}

/** A row of round icon buttons linking to every social profile. */
export function SocialLinks({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <ul className={`social-links social-links--${tone}`}>
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            aria-label={`${social.name}: ${social.handle}`}
            title={`${social.name} · ${social.handle}`}
          >
            <SocialIcon icon={social.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
