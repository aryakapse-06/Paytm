import PropTypes from 'prop-types'
import { money } from '../api'

export function Balance({ value, refresh, loading }) {
  return <section className="balance panel">
    <div>Demo wallet balance
      <h1>{value == null ? '—' : money(value)}</h1>
      <button className="link" disabled={loading} onClick={refresh}>{loading ? 'Loading…' : '↻ Refresh'}</button>
    </div>
    <img src="/wallet.svg" alt="" />
  </section>
}
Balance.propTypes = { value: PropTypes.number, refresh: PropTypes.func, loading: PropTypes.bool }
