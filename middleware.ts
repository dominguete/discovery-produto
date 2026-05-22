import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const secret = process.env.SESSION_SECRET
  const cookie = request.cookies.get('dm-session')

  if (!secret || !cookie || cookie.value !== secret) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/map/:path*'],
}
