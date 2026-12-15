import PropTypes from 'prop-types'

export function Appbar({ username, logout }) {
  return <header>
    <div className="brand">pay<span>tm</span></div>
    {username ? <div className="row"><span className="email">{username}</span>
      <button className="link" onClick={logout}>Sign out</button></div>
      : <span className="badge">Demo wallet</span>}
  </header>
}
Appbar.propTypes = { username: PropTypes.string, logout: PropTypes.func }
