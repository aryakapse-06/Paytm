import PropTypes from 'prop-types'
import { money } from '../../api'

export function MoneySent({ amount, recipient, onBack }) {
  return (
    <main className="receipt panel">
      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
        <circle cx="38" cy="38" r="38" fill="#ddf8ee" />
        <circle cx="38" cy="38" r="29" fill="#00875f" />
        <path d="M24 38l10 10 18-20" fill="none" stroke="white" strokeWidth="5"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h1 role="status">Money sent</h1>
      <strong className="sent-amount">{money(amount)}</strong>
      <p>To <strong>{recipient.firstName} {recipient.lastName}</strong></p>
      <small>{recipient.username}</small>
      <button className="primary" onClick={onBack}>Back to dashboard</button>
    </main>
  )
}

MoneySent.propTypes = {
  amount: PropTypes.number.isRequired,
  recipient: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    username: PropTypes.string
  }).isRequired,
  onBack: PropTypes.func.isRequired
}
