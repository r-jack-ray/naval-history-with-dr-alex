# A shorter web address for Dr Clarke's video archive

Timestamp: 2026-12-31T13:34:06

**For discussion only.** The [current archive](https://r-jack-ray.github.io/naval-history-with-dr-alex/) stays as it is unless Dr Clarke is interested and we agree separately to go ahead.

## How to raise it

> Would it help to have a shorter address for the archive to read out on the channel? If you already have a web address of your own, we could use something like `archive.dralexclarke.example`. You'd keep control of where it leads. I could carry on looking after the archive without needing your login.

That's a made-up example. With either option, Dr Clarke would keep the domain registered in his name, handle renewals and keep the login and account recovery details. He could change where the address takes people or stop using it at any time.

## What would visitors see?

Both options give him the same short address to say aloud. The difference shows up when someone opens the archive and copies a link to a particular note.

| Option | Address in the browser and on copied links | What's involved |
| --- | --- | --- |
| A shortcut to the current archive | `r-jack-ray.github.io/naval-history-with-dr-alex/...` | Dr Clarke or his provider sets up forwarding. The archive stays as it is. |
| His address on every page | `archive.dralexclarke.example/...` | We set up publishing under an account he controls and agree how future updates will reach the site. |

If a shortcut is enough, the simplest first step is to ask his provider whether it can forward visitors securely from the short address to [the archive](https://r-jack-ray.github.io/naval-history-with-dr-alex/). This option needs no changes on GitHub.

## Only if he wants his address on every page

1. **Agree how to publish updates.** Dr Clarke would own the GitHub project that publishes the site, either personally or through an organisation he controls. I could keep maintaining the archive in its current project. We'd decide whether his project picks up updates automatically or waits for his approval.
2. **Connect the address.** Dr Clarke or his administrator would [verify the address](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) under the same GitHub account or organisation that publishes the site. They would then [connect the address to GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-a-subdomain).
3. **Check both addresses before sharing the new one.** I'd test secure access (HTTPS), search and links to individual notes. The new site won't automatically redirect old bookmarks, so I'd keep the current site working while we test those links and agree how to preserve them.

If Dr Clarke later stops using GitHub Pages, he or his provider should change or remove the setting that sends visitors there before switching off the site.

### Setup notes for whoever handles the technical work

- Dr Clarke or his provider manages DNS, the settings that tell browsers where to find the site. Keep GitHub's verification record (`TXT`) in place. Save the short address in GitHub Pages before adding the record (`CNAME`) that points it to the publishing account's `name.github.io` address, without the project name.
- I'd update the site's address and remove the `/naval-history-with-dr-alex` prefix for the new site only, including in the sitemap and automated checks.
