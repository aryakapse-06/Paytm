import PropTypes from 'prop-types'

export function Button({ label, disabled }) {
  return <button className="primary" type="submit" disabled={disabled}>{label} <span aria-hidden="true">→</span></button>
}
Button.propTypes = { label: PropTypes.string, disabled: PropTypes.bool }
