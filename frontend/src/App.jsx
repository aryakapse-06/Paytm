import { useState } from 'react'
import { Signup } from './pages/signup/Signup'
import { Signin } from './pages/signin/Signin'
import { Dashboard } from './pages/Dashboard'
import { Appbar } from './components/Appbar'
import './App.css'

export default function App() {
  const [session, setSession] = useState(() => JSON.parse(sessionStorage.getItem('wallet')))
  const [page, setPage] = useState('signup')
  const [newEmail, setNewEmail] = useState('')

  function showSignin(email = '') {
    setNewEmail(email)
    setPage('signin')
  }

  function login(data) {
    sessionStorage.setItem('wallet', JSON.stringify(data))
    setSession(data)
  }

  function logout() {
    sessionStorage.removeItem('wallet')
    setSession(null)
    showSignin()
  }

  if (session) {
    return (
      <>
        <Appbar username={session.username} logout={logout} />
        <Dashboard token={session.token} logout={logout} />
      </>
    )
  }

  return (
    <>
      <Appbar />
      <main className="auth panel">
        <aside>
          <h2>Send money<br /><span>in seconds.</span></h2>
          <p>One simple wallet for everyday transfers.</p>
          <img src="/wallet.svg" alt="" />
        </aside>

        {page === 'signup' ? (
          <Signup showSignin={showSignin} />
        ) : (
          <Signin email={newEmail} login={login} showSignup={() => setPage('signup')} />
        )}
      </main>
    </>
  )
}
