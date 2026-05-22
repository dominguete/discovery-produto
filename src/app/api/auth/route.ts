import { NextRequest, NextResponse } from 'next/server'

const COOKIE = 'dm-session'
const MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export async function POST(req: NextRequest) {
  const { action, password } = await req.json()

  if (action === 'logout') {
    const res = NextResponse.json({ ok: true })
    res.cookies.delete(COOKIE)
    return res
  }

  if (action === 'login') {
    const correctPassword = process.env.ACCESS_PASSWORD
    const secret = process.env.SESSION_SECRET

    if (!correctPassword || !secret) {
      return NextResponse.json(
        { error: 'Servidor mal configurado. Verifique as variáveis de ambiente.' },
        { status: 500 }
      )
    }

    if (password !== correctPassword) {
      return NextResponse.json({ error: 'Senha incorreta.' }, { status: 401 })
    }

    const res = NextResponse.json({ ok: true })
    res.cookies.set(COOKIE, secret, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: MAX_AGE,
      path: '/',
    })
    return res
  }

  return NextResponse.json({ error: 'Ação inválida.' }, { status: 400 })
}
