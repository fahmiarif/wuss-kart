// Dipanggil harian oleh Vercel Cron supaya database Supabase gratis tidak dijeda karena sepi.
export default async function handler(req, res) {
  const r = await fetch('https://veaetfhdorhzevoubktm.supabase.co/functions/v1/wuss', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aksi: 'ping' }),
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
