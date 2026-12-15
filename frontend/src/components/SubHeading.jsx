import PropTypes from 'prop-types'

export function SubHeading({ label }) {
  return <p className="subtitle">{label}</p>
}
SubHeading.propTypes = { label: PropTypes.string }
