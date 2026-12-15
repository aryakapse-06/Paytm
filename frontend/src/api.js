export async function api(path, token, body) {
  const response = await fetch('/api/v1/' + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: 'Bearer ' + token })
    },
    body: JSON.stringify(body)
  }).catch(() => null)
  const data = response && await response.json().catch(() => null)
  if (!response?.ok || !data) {
    const error = new Error(data?.message || 'Cannot reach the server. Check your connection.')
    error.status = response?.status
    throw error
  }
  return data
}

export const money = value => '₹' + value.toLocaleString('en-IN')
