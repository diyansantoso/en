import { ICONS } from '@/lib/iconData';

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const b64 = ICONS[file];
  if (!b64) return new Response('Tidak ditemukan', { status: 404 });
  return new Response(Buffer.from(b64, 'base64'), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
