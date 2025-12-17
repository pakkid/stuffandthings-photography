import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const maintenanceMode = process.env.MAINTENANCE_MODE === 'true'

  if (
    maintenanceMode &&
    !req.nextUrl.pathname.startsWith('/maintenance')
  ) {
    return NextResponse.redirect(
      new URL('/maintenance.html', req.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
