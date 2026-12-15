import PropTypes from 'prop-types'

export function Heading({ label }) {
  return <h1>{label}</h1>
}
Heading.propTypes = { label: PropTypes.string }
