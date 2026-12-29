# TradesMatch RO

Simple, practical marketplace connecting Romanian homeowners and businesses with scarce skilled trades: electricians, plumbers, solar installers, carpenters, welders.

**Problem solved**: Romania has severe shortages in construction and skilled trades (EURES, Ministry of Labour data: thousands of open positions, salaries up to ~1.500 EUR net). Clients struggle to find reliable pros; good workers are overloaded.

**Profit model**: 
- 10-15% commission on completed jobs
- Premium subscriptions for pros (featured listing, more leads) 50-150 RON/month
- Lead fees for high-value jobs

**Target geography**: Start in Bucharest + Ilfov, Cluj-Napoca, Timisoara, then expand to regional cities and rural areas near them.

## Tech stack (KISS, enterprise-grade enough)
- Next.js 14 (App Router) frontend + API routes
- PostgreSQL (Supabase or self-hosted)
- Tailwind CSS
- Docker for easy deploy
- Auth: NextAuth or simple JWT

## Quick start
```bash
docker-compose up
```

## Action plan to launch and profit

### Week 1-2: Validate & Legal
1. Talk to 10 electricians/plumbers in your city. Ask: how do you get jobs now? Would you pay for leads?
2. Talk to 10 potential clients (friends, local Facebook groups).
3. Register SRL (or PFA if starting solo). Use e-Factura, ANAF.
4. Domain + hosting (Vercel + Supabase free tier to start).

### Week 3-4: MVP
- Simple listing of pros with skills, location, rating
- Job posting form for clients
- WhatsApp/email notifications (no complex matching yet)
- Basic admin

### Month 2: First money
- Manually onboard 20 pros (offer free first month)
- Post in local Facebook groups "Electrician needed?" → direct to platform
- Charge commission on first 5 jobs yourself if needed

### Month 3+: Scale
- Add payment (Stripe or local: Netopia, EuPlatesc)
- SEO for "electrician Bucuresti", "instalator Cluj"
- Partner with material suppliers for referrals
- Expand to solar installers (huge demand from PNRR/EU funds)

## Why it works
Demand > supply is structural (aging workforce, emigration, low vocational training). Platform reduces friction and takes a cut of the high hourly rates already being paid.

Keep it stupid simple. Don't build AI matching on day 1. Manual ops + good UX wins.

## Folder structure
```
/app          # Next.js app
/prisma       # schema
/docker
README.md
```
