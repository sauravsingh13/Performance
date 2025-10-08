import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ ok: true, message: 'Hello from /api/hello 👋' }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' } })
}
