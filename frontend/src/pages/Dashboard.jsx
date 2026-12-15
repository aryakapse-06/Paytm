import { useCallback, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { api, money } from '../api'
import { Balance } from '../components/Balance'
import { Users } from '../components/Users'
import { InputBox } from '../components/InputBox'
import { Button } from '../components/Button'
import { MoneySent } from './money-sent/MoneySent'

export function Dashboard({ token, logout }) {
  const [balance, setBalance] = useState(null)
  const [users, setUsers] = useState([])
  const [recipient, setRecipient] = useState(null)
  const [amount, setAmount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState(null)
  const dialog = useRef(null)

  const refresh = useCallback(async signal => {
    setLoading(true)
    setError('')
    try {
      const [account, directory] = await Promise.all([api('account/balance', token), api('user/bulk', token)])
      if (signal?.aborted) return
      setBalance(account.balance)
      setUsers(directory.users)
    } catch (err) {
      if (signal?.aborted) return
      if (err.status === 401) logout()
      setError(err.message)
      setBalance(null)
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [token, logout])

  useEffect(() => {
    const controller = new AbortController()
    refresh(controller.signal)
    return () => controller.abort()
  }, [refresh])

  function select(user) {
    setRecipient(user)
    setAmount(0)
    dialog.current.showModal()
  }

  async function transfer(event) {
    event.preventDefault()
    if (sending) return
    if (!amount) {
      setAmount(Number(event.currentTarget.elements.amount.value))
      return
    }
    setSending(true)
    try {
      await api('account/transfer', token, { to: recipient._id, amount })
      dialog.current.close()
      setReceipt({ amount, recipient })
    } catch (err) {
      if (err.status === 401) logout()
      setError(err.status ? err.message : 'Transfer unconfirmed. Check your balance before trying again.')
      setBalance(null)
      dialog.current.close()
    } finally {
      setSending(false)
    }
  }

  function backToDashboard() {
    setReceipt(null)
    refresh()
  }

  if (receipt) {
    return <MoneySent amount={receipt.amount} recipient={receipt.recipient} onBack={backToDashboard} />
  }

  return <main className="dashboard">
    <Balance value={balance} loading={loading} refresh={() => refresh()} />
    {error && <p role="alert">{error}</p>}
    {!loading && balance !== null && <Users users={users} onSelect={select} />}
    <dialog ref={dialog} aria-labelledby="send-title" onCancel={e => sending && e.preventDefault()}
      onClose={() => setRecipient(null)}>
      {recipient && <form onSubmit={transfer}>
        <h2 id="send-title">{amount ? 'Confirm transfer' : 'Send money'}</h2>
        <p>To <strong>{recipient.firstName} {recipient.lastName}</strong><small>{recipient.username}</small></p>
        {amount ? <h1>{money(amount)}</h1> :
          <InputBox name="amount" type="number" min="1" step="1" max={balance} label="Amount (₹)" placeholder="0" />}
        <p>Available balance: {money(balance)}</p>
        <Button disabled={sending || !balance} label={sending ? 'Sending…' : amount ? 'Send ' + money(amount) : 'Review transfer'} />
        <button type="button" className="link cancel" disabled={sending} onClick={() => dialog.current.close()}>Cancel</button>
      </form>}
    </dialog>
  </main>
}
Dashboard.propTypes = { token: PropTypes.string, logout: PropTypes.func }
