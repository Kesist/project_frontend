export default async function userRegister(
  name: string,
  email: string,
  tel: string,
  password: string
) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, tel, password, role: 'user' }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Register failed: ${response.status}`)
  }

  return data
}
