const API_URL = 'https://api.raicesproject.eu/api';
const SITE_KEY = 'finnova_foundation';

export async function sendContacto(data: {
  nombre: string;
  email: string;
  organizacion?: string;
  asunto: string;
  mensaje: string;
}): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${API_URL}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-site-key': SITE_KEY },
    body: JSON.stringify(data),
  });
  return res.json();
}
