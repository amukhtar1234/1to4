# 1 TO 4 LIMITED — official website (Next.js)

Next.js 15 (App Router), plain JavaScript, no database, no paid services. All pages are statically generated. Dark/light theme toggle (dark by default, choice remembered).

## Run locally
    npm install
    cp .env.example .env.local   # then fill in WhatsApp number and email
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production check

## Edit content
All text lives in `lib/site.js`: phones, stats, services, solutions, projects (with status), industries, team and call-to-action messages.

## Deploy free on Vercel
1. Push this folder to a GitHub repository.
2. vercel.com > Add New > Project > import the repo (framework: Next.js, defaults are fine).
3. Optional environment variables: NEXT_PUBLIC_SITE_URL=https://www.1to4.ng, NEXT_PUBLIC_EMAIL. WhatsApp defaults to 2347060486000 (change with NEXT_PUBLIC_WHATSAPP). Deploy.
4. Project > Settings > Domains > add `1to4.ng` and `www.1to4.ng`. Vercel shows the DNS records to create at your .ng registrar (usually an A record for the apex and a CNAME for www). Wait for verification; HTTPS is automatic.

## Notes
- Contact form opens WhatsApp with the message prefilled; nothing is stored and no keys exist in the code.
