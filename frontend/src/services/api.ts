const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  return res.json();
}
