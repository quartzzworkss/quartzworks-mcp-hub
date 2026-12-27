# MCP Directory Submission Cards (Quartz Works)

## Step 1 — Official MCP Registry (auto-syncs PulseMCP, Glama & LobeHub)
Publish each `servers/<slug>/server.json` using `mcp-publisher` after pushing `quartzworks-mcp-hub` to GitHub.

## Step 2 — Manual Directory Cards (Smithery, Glama, MCP.so, Awesome-MCP-Servers)

### Actor #1 — `multi-ats-live-jobs-api` (PUBLIC NOW)
- **Name:** `Multi-ATS Live Jobs API (Greenhouse, Lever, Ashby & MCP)`
- **Namespace:** `io.github.quartzzworkss/multi-ats-live-jobs-api`
- **Category:** `Recruiting / HR`
- **Homepage:** `https://apify.com/quartzworks/multi-ats-live-jobs-api`
- **Remote MCP URL:** `https://quartzworks--multi-ats-live-jobs-api.apify.actor/mcp`
- **Auth:** `Bearer Token (Authorization: Bearer <APIFY_API_TOKEN>)`
- **Short Description:** `Live hiring data across 7 ATS platforms (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Personio, Recruitee).`
- **Tools:** `detect_company_ats, search_live_ats_jobs, diff_new_hiring_signals`

### Actor #2 — `app-store-aso-keyword-intel` (PUBLIC NOW)
- **Name:** `App Store ASO Keyword Intel & Rank Tracker (iOS + MCP)`
- **Namespace:** `io.github.quartzzworkss/app-store-aso-keyword-intel`
- **Category:** `Mobile Marketing / ASO`
- **Homepage:** `https://apify.com/quartzworks/app-store-aso-keyword-intel`
- **Remote MCP URL:** `https://quartzworks--app-store-aso-keyword-intel.apify.actor/mcp`
- **Auth:** `Bearer Token (Authorization: Bearer <APIFY_API_TOKEN>)`
- **Short Description:** `Keyword difficulty (0-100), opportunity scores, Top Free/Paid charts & daily rank diffs in 128 MB RAM.`
- **Tools:** `analyze_aso_keyword, track_app_rankings, discover_niche_opportunities`

### Actor #3 — `us-federal-govcon-bids-api` (SUBMIT AFTER PUBLISHING ACTOR)
- **Name:** `US Federal GovCon Bids, RFPs & Grants API (SAM.gov + MCP)`
- **Namespace:** `io.github.quartzzworkss/us-federal-govcon-bids-api`
- **Category:** `GovCon / B2G`
- **Homepage:** `https://apify.com/quartzworks/us-federal-govcon-bids-api`
- **Remote MCP URL:** `https://quartzworks--us-federal-govcon-bids-api.apify.actor/mcp`
- **Auth:** `Bearer Token (Authorization: Bearer <APIFY_API_TOKEN>)`
- **Short Description:** `Live US federal RFPs (SAM.gov), incumbent awards (USAspending.gov) & federal grants (Grants.gov) with NAICS filters.`
- **Tools:** `search_federal_rfps, get_incumbent_awards, check_new_bids_since`

### Actor #4 — `direct-tech-stack-dns-detector` (SUBMIT AFTER PUBLISHING ACTOR)
- **Name:** `Website Tech Stack & DNS Detector API (Subdomains + MCP)`
- **Namespace:** `io.github.quartzzworkss/direct-tech-stack-dns-detector`
- **Category:** `B2B Sales / Technographics`
- **Homepage:** `https://apify.com/quartzworks/direct-tech-stack-dns-detector`
- **Remote MCP URL:** `https://quartzworks--direct-tech-stack-dns-detector.apify.actor/mcp`
- **Auth:** `Bearer Token (Authorization: Bearer <APIFY_API_TOKEN>)`
- **Short Description:** `Detect 100+ SaaS, cloud, CDN, analytics & CRM technologies via direct DNS + HTTP across exact subdomains.`
- **Tools:** `detect_tech_stack, filter_domains_by_tech, check_dns_saas_stack`

### Actor #5 — `sec-edgar-filings-insider-api` (SUBMIT AFTER PUBLISHING ACTOR)
- **Name:** `SEC EDGAR Filings, Insider Trades & XBRL API (Form 4 + MCP)`
- **Namespace:** `io.github.quartzzworkss/sec-edgar-filings-insider-api`
- **Category:** `FinTech / Public Markets`
- **Homepage:** `https://apify.com/quartzworks/sec-edgar-filings-insider-api`
- **Remote MCP URL:** `https://quartzworks--sec-edgar-filings-insider-api.apify.actor/mcp`
- **Auth:** `Bearer Token (Authorization: Bearer <APIFY_API_TOKEN>)`
- **Short Description:** `Live 10-K/10-Q/8-K filings, parsed Form 4 XML insider trades, normalized US-GAAP/IFRS XBRL & EFTS full-text search.`
- **Tools:** `get_company_filings, get_insider_trades, get_company_financials, search_sec_filings`

## Awesome-MCP-Servers PR Lines (`punkpeye/awesome-mcp-servers`)
```markdown
- [Quartz Works Multi-ATS Live Jobs API (Greenhouse, Lever, Ashby & MCP)](https://apify.com/quartzworks/multi-ats-live-jobs-api) - Remote Streamable HTTP MCP server: Live hiring data across 7 ATS platforms (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Personio, Recruitee).
- [Quartz Works App Store ASO Keyword Intel & Rank Tracker (iOS + MCP)](https://apify.com/quartzworks/app-store-aso-keyword-intel) - Remote Streamable HTTP MCP server: Keyword difficulty (0-100), opportunity scores, Top Free/Paid charts & daily rank diffs in 128 MB RAM.
- [Quartz Works US Federal GovCon Bids, RFPs & Grants API (SAM.gov + MCP)](https://apify.com/quartzworks/us-federal-govcon-bids-api) - Remote Streamable HTTP MCP server: Live US federal RFPs (SAM.gov), incumbent awards (USAspending.gov) & federal grants (Grants.gov) with NAICS filters.
- [Quartz Works Website Tech Stack & DNS Detector API (Subdomains + MCP)](https://apify.com/quartzworks/direct-tech-stack-dns-detector) - Remote Streamable HTTP MCP server: Detect 100+ SaaS, cloud, CDN, analytics & CRM technologies via direct DNS + HTTP across exact subdomains.
- [Quartz Works SEC EDGAR Filings, Insider Trades & XBRL API (Form 4 + MCP)](https://apify.com/quartzworks/sec-edgar-filings-insider-api) - Remote Streamable HTTP MCP server: Live 10-K/10-Q/8-K filings, parsed Form 4 XML insider trades, normalized US-GAAP/IFRS XBRL & EFTS full-text search.
```
