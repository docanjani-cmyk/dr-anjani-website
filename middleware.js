import { NextResponse } from 'next/server'

// AI agent fetchers (Cloudflare's "Markdown for Agents" pattern, LangChain,
// Claude) send Accept: text/markdown to get clean content instead of parsing
// HTML. Scoped to the homepage only — /index.md is the one markdown twin we
// maintain today, sourced from llms.txt.
export function middleware(request) {
  const accept = request.headers.get('accept') || ''
  if (accept.includes('text/markdown')) {
    return NextResponse.rewrite(new URL('/index.md', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: '/',
}
