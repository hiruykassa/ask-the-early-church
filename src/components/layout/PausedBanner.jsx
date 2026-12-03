/**
 * PausedBanner — site-wide notice shown while the backend (App Runner) is
 * paused to stop hosting costs. Search and the reader need the API, so this
 * tells visitors why they don't work instead of leaving them with errors.
 *
 * To bring the site back: resume the App Runner service, then delete this
 * component and its <PausedBanner /> line in main.jsx.
 */
import { Link } from 'react-router-dom'
import './PausedBanner.css'

export default function PausedBanner() {
  return (
    <div className="paused-banner" role="status">
      <strong>Ask the Early Church is paused.</strong>{' '}
      Search and the reader are offline for now to keep hosting costs down.
      Nothing has been deleted: the full library is preserved and the site can
      come back. Thank you to everyone who used it.{' '}
      <Link to="/contact">Contact</Link>
    </div>
  )
}
