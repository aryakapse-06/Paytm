import { useState } from 'react'
import PropTypes from 'prop-types'
import { api } from '../../api'
import { Heading } from '../../components/Heading'
import { SubHeading } from '../../components/SubHeading'
import { InputBox } from '../../components/InputBox'
import { Button } from '../../components/Button'
import { BottomWarning } from '../../components/BottomWarning'

export function Signup({ showSignin }) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignup(event) {
    event.preventDefault()
    const user = Object.fromEntries(new FormData(event.currentTarget))
    setLoading(true)
    setError('')

    try {
      await api('user/signup', null, user)
      showSignin(user.username)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSignup}>
      <Heading label="Create an account" />
      <SubHeading label="Sign up to start using your demo wallet." />

      <fieldset disabled={loading}>
        <div className="names">
          <InputBox label="First name" name="firstName" placeholder="Aarav" autoComplete="given-name" pattern=".*\S.*" />
          <InputBox label="Last name" name="lastName" placeholder="Sharma" autoComplete="family-name" pattern=".*\S.*" />
        </div>
        <InputBox label="Email address" name="username" type="email" placeholder="you@example.com" autoComplete="username" />
        <InputBox label="Password" name="password" type="password" placeholder="Create a password" autoComplete="new-password" />

        {error && <p role="alert">{error}</p>}
        <Button label={loading ? 'Creating account…' : 'Sign up'} />
        <BottomWarning label="Already have an account?" buttonText="Sign in" onClick={() => showSignin()} />
      </fieldset>
    </form>
  )
}

Signup.propTypes = { showSignin: PropTypes.func.isRequired }
