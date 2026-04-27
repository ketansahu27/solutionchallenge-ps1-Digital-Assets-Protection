import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Without Supabase, we treat all users as logged in with the MOCK_USER.
  // Redirect root, login, and signup directly to the dashboard.
  if (
    request.nextUrl.pathname === '/' ||
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  ) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
