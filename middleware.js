export function middleware(request) {
  if (request.nextUrl.hostname === '1to4.ng') {
    return Response.redirect(
      `https://www.1to4.ng${request.nextUrl.pathname}${request.nextUrl.search}`,
      308
    )
  }
}

export const config = {
  matcher: '/:path*',
}