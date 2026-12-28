# Company content

The site reads Markdown from two places: `../Details/` first, then this folder. Add a file, and its section fills in. While `npm run dev` is running the page updates by itself; otherwise run `npm run content` or rebuild.

| File | Where it appears |
| --- | --- |
| `company-profile.md` | About the Company: added below "Our story". `Name:` also sets the site name |
| `brand-story.md` | About the Company: added below "Our story" |
| `client-journey.md` | About: "How a journey is planned", replacing the general steps |
| `business-details.md` | Footer, Our Team and About: contact |
| `policies.md` | About: payment, cancellation and refund terms |

Any headings work. Facts written as `- **Label:** value` lines are picked up as facts:

```md
# Business details

- **Email:** ...
- **Phone:** ...
- **WhatsApp:** ...
- **Address:** ...
- **Post code:** ...
- **Licence:** ...

## Office hours

...
```

In `client-journey.md`, each `##` heading becomes one numbered step.
