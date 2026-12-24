export async function request(path, method = 'GET', data) {
  const response = await fetch('/api/' + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result) throw new Error(result?.message || 'Could not reach the server.')
  return result
}
