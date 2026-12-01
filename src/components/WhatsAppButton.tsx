import { whatsappUrl } from '../data/profile'
import { WhatsappIcon } from './Icons'

/** Floating "Chat on WhatsApp" button shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      className="wa-float"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Joseph on WhatsApp"
    >
      <WhatsappIcon />
      <span className="wa-label" aria-hidden="true">
        Chat on WhatsApp
      </span>
    </a>
  )
}
