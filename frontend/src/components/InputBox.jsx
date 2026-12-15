import PropTypes from 'prop-types'
import { useState } from 'react'

export function InputBox({ label, type = 'text', ...props }) {
  const [visible, setVisible] = useState(false)
  return <div className="field">
    <label htmlFor={props.name}>{label}</label>
    <input id={props.name} type={visible ? 'text' : type} required {...props} />
    {type === 'password' && <button type="button" className="eye" onClick={() => setVisible(!visible)}
      aria-label={visible ? 'Hide password' : 'Show password'}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>
        {visible && <path d="M3 3L21 21"/>}
      </svg>
    </button>}
  </div>
}
InputBox.propTypes = { label: PropTypes.string, type: PropTypes.string, name: PropTypes.string }
