import { useState } from 'react'
import PropTypes from 'prop-types'

export function Users({ users, onSelect }) {
  const [filter, setFilter] = useState('')
  const matches = users.filter(user =>
    [user.firstName, user.lastName, user.username].join(' ').toLowerCase().includes(filter.trim().toLowerCase())
  )

  return <section className="people panel">
    <h2>Send money</h2>
    <input type="search" aria-label="Search users" placeholder="Search by name or email"
      value={filter} onChange={event => setFilter(event.target.value)} />
    {matches.map(user => <div className="person row" key={user._id}>
      <span className="avatar">{user.firstName[0]}{user.lastName[0]}</span>
      <div className="details"><strong>{user.firstName} {user.lastName}</strong><small>{user.username}</small></div>
      <button className="send" onClick={() => onSelect(user)}>Send →</button>
    </div>)}
    {!matches.length && <p>{users.length ? 'No matching users.' : 'No other accounts yet. Sign up with a second email to try a transfer.'}</p>}
  </section>
}
Users.propTypes = { users: PropTypes.array, onSelect: PropTypes.func }
