# Quartz Works — Public B2B Data & Standby MCP Hub

Lightweight, zero-proxy, stateless **Streamable HTTP MCP servers** hosted on Apify Standby (`128–256 MB` RAM, `<750 tokens` per tool response, `0%` private PII).

> All endpoints use standard `Authorization: Bearer <YOUR_APIFY_API_TOKEN>` headers and work out of the box with **Claude Desktop, Cursor, Windsurf, Claude Code, OpenClaw, and n8n**.

## Available MCP Servers

| Server | Vertical | Remote MCP Endpoint (Streamable HTTP) | Exposed Tools |
| :--- | :--- | :--- | :--- |
| [Multi-ATS Live Jobs API (Greenhouse, Lever, Ashby & MCP)](https://apify.com/quartzworks/multi-ats-live-jobs-api) | Recruiting / HR | `https://quartzworks--multi-ats-live-jobs-api.apify.actor/mcp` | `detect_company_ats`, `search_live_ats_jobs`, `diff_new_hiring_signals` |
| [App Store ASO Keyword Intel & Rank Tracker (iOS + MCP)](https://apify.com/quartzworks/app-store-aso-keyword-intel) | Mobile Marketing / ASO | `https://quartzworks--app-store-aso-keyword-intel.apify.actor/mcp` | `analyze_aso_keyword`, `track_app_rankings`, `discover_niche_opportunities` |
| [US Federal GovCon Bids, RFPs & Grants API (SAM.gov + MCP)](https://apify.com/quartzworks/us-federal-govcon-bids-api) | GovCon / B2G | `https://quartzworks--us-federal-govcon-bids-api.apify.actor/mcp` | `search_federal_rfps`, `get_incumbent_awards`, `check_new_bids_since` |
| [Website Tech Stack & DNS Detector API (Subdomains + MCP)](https://apify.com/quartzworks/direct-tech-stack-dns-detector) | B2B Sales / Technographics | `https://quartzworks--direct-tech-stack-dns-detector.apify.actor/mcp` | `detect_tech_stack`, `filter_domains_by_tech`, `check_dns_saas_stack` |
| [SEC EDGAR Filings, Insider Trades & XBRL API (Form 4 + MCP)](https://apify.com/quartzworks/sec-edgar-filings-insider-api) | FinTech / Public Markets | `https://quartzworks--sec-edgar-filings-insider-api.apify.actor/mcp` | `get_company_filings`, `get_insider_trades`, `get_company_financials`, `search_sec_filings` |

## Quick Connect (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "multi-ats-live-jobs-api": {
      "url": "https://quartzworks--multi-ats-live-jobs-api.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

## Included in This Repository

- `servers/<slug>/server.json` — Official MCP Registry (`registry.modelcontextprotocol.io`) metadata manifests.
- `n8n-templates/` — Ready-to-import `n8n` workflow templates using native `HTTP Request` nodes (`120s` timeout, zero community nodes required).
- `blueprints/` — Copy-paste **Clay.com HTTP Enrichment** recipes.
- `examples/` — Minimal Python & TypeScript scripts calling Apify REST API v2.

## License

MIT — see [LICENSE](./LICENSE).
