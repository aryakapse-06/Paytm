import PropTypes from 'prop-types'

export function BottomWarning({ label, buttonText, onClick }) {
  return <p className="switch">{label} <button type="button" className="link" onClick={onClick}>{buttonText}</button></p>
}
BottomWarning.propTypes = { label: PropTypes.string, buttonText: PropTypes.string, onClick: PropTypes.func }
