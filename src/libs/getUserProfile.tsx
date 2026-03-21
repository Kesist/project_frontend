export default async function getUserProfile(token: string) {
  const response = await fetch(
    'https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/me',
    {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!response.ok) {
    throw new Error(`Get profile failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
