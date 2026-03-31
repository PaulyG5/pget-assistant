import { NextResponse } from 'next/server'

export function middleware(request) {
  if (request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  const basicAuth = request.headers.get('authorization')
  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1]
    const decoded = atob(authValue)
    const pwd = decoded.includes(':') ? decoded.split(':').slice(1).join(':') : decoded
    const validPassword = process.env.APP_PASSWORD || 'pget2026'
    if (pwd === validPassword) {
      return NextResponse.next()
    }
  }

  return new NextResponse('Authentication Required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="PGET Executive Assistant"',
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
