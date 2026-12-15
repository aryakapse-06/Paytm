import { useState } from 'react'
import PropTypes from 'prop-types'
import { api } from '../../api'
import { Heading } from '../../components/Heading'
import { SubHeading } from '../../components/SubHeading'
import { InputBox } from '../../components/InputBox'
import { Button } from '../../components/Button'
import { BottomWarning } from '../../components/BottomWarning'

export function Signin({ email, login, showSignup }) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignin(event) {
    event.preventDefault()
    const { username, password } = Object.fromEntries(new FormData(event.currentTarget))
    setLoading(true)
    setError('')

    try {
      const { token } = await api('user/signin', null, { username, password })
      login({ token, username })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSignin}>
      <Heading label="Welcome back" />
      {email && !error ? (
        <p className="subtitle" role="status">Account created. Sign in to continue.</p>
      ) : (
        <SubHeading label="Sign in to your demo wallet." />
      )}

      <fieldset disabled={loading}>
        <InputBox label="Email address" name="username" type="email"
          defaultValue={email} placeholder="you@example.com" autoComplete="username" />
        <InputBox label="Password" name="password" type="password"
          placeholder="Enter your password" autoComplete="current-password" />

        {error && <p role="alert">{error}</p>}
        <Button label={loading ? 'Signing in…' : 'Sign in'} />
        <BottomWarning label="New to Paytm?" buttonText="Sign up" onClick={showSignup} />
      </fieldset>
    </form>
  )
}

Signin.propTypes = {
  email: PropTypes.string,
  login: PropTypes.func.isRequired,
  showSignup: PropTypes.func.isRequired
}
