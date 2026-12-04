---
# Descriptions and roles follow the approved profile copy (Upwork portfolio wording).
selected:
  [
    {
      title: 'Consolidating many client CMS datasets into one shared dataset',
      meta: 'Touchless Inc. · 2026',
      role: 'Led implementation and cutover; refined the plan',
      description: 'Every dealer client had its own Sanity dataset, with its own editor roles, tokens and API traffic. I led the implementation and cutover that moved them into one shared, tenant-aware dataset. After the move, new clients needed no new dataset, roles or Studio, and uncached API requests fell by about 85%. Each client moved during a short planned editor freeze, and old datasets were deleted only after a tested restore. The work followed a colleague''s plan, which I refined and extended along the way.',
    },
    {
      title: 'Rebuilding a dealer inventory sync pipeline on Cloudflare Workflows',
      meta: 'Touchless Inc. · 2026',
      role: 'Go-to engineer; co-designed the rebuild, led implementation',
      description: 'A dealer''s website is only as good as the inventory behind it, and that inventory arrives from many vendors in many formats. For years I was the go-to engineer for the TypeScript pipeline that turns it into live listings. In 2026 I co-designed its rebuild on Cloudflare Workflows and led the implementation. Each feed runs in isolation, a run can be rehearsed without touching real data, and one dealer group can be resynced on its own.',
    },
    {
      title: 'Moving production services off a GraphQL layer to direct PostgreSQL',
      meta: 'Touchless Inc. · 2026',
      role: 'Co-led and co-designed; built, released and maintained',
      description: 'The hard part of replacing a data layer is everything that quietly depends on it. Production Cloudflare Workers read and wrote through a Hasura GraphQL layer, and I co-led their move to direct PostgreSQL. We designed it so nothing calling those services had to change, with the same responses, queue behavior and error handling. Then I cleaned up the old layer in stages, dropping unused tables, untracking raw tables and removing stale GraphQL code.',
    },
  ]
earlier:
  [
    {
      title: 'Koons and the previous dealer website platform',
      meta: 'Touchless Inc.',
      description: 'Until its latest rebuild, Koons.com ran on a platform that powered websites for multiple car dealers. On the core team I built the inventory search and detail pages shoppers used, the shared component library behind them, and the edge logic that served them. It''s also where my work on the platform''s inventory and data systems began.',
    },
    {
      title: 'Executive analytics dashboard',
      meta: 'Enterprise client · Upwork',
      description: 'An enterprise client handed me their TypeScript and React analytics dashboard, a codebase I hadn''t written, and needed someone to keep it moving. Over four months I made it mine: reusable charts, image and PDF export, an API integration that holds up when one request fails, and a modernized styling system.',
    },
    {
      title: 'Ecommerce sites',
      meta: 'Client work · 2021',
      description: 'Gatsby ecommerce sites for two brands, built for a client. Both brands have since moved to other platforms.',
    },
  ]
---
