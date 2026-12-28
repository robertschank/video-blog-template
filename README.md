# Video blog template

Where you share your work quietly shapes the work you make.

Social media is a good way to be found. But being found and having a place of your own are two different things.

This template gives you the second: a website with your videos, your email list, and a tip jar. You own all of it. Get it up and running for free in about 15 minutes. Keep posting wherever you like, and point people to your site.

You get a free address like yourusername.github.io. A shorter one like yourname.com costs about $12 a year, and you can connect it anytime.

What's in it:

- Video cards from YouTube or Vimeo, with a tag filter, pinned posts and newest/oldest sorting
- A "Rough cuts" tag for low-effort posts that stay off the main page
- An email list box that works with any email service
- A tip button and a monthly support button, using any payment link
- RSS feed, light and dark mode that follows the visitor's device, no analytics scripts

Videos and thumbnails still load from YouTube or Vimeo. This template does not host video files.

## Set up (about 15 minutes)

1. Click **Use this template**, then **Create a new repository**. Make it **public**. Name it `yourusername.github.io` for the simplest setup.
2. In the new repository, go to **Settings > Pages**. Under Build and deployment, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. Your site appears at `https://yourusername.github.io` in a minute or two.
3. Open `_config.yml` (click the file, then the pencil icon). Change the site name, your name, your tagline and `url`. Commit.
4. Open `about.md` and write your own text.
5. Delete the sample files in the `_posts` folder and add your own (next section).

## Add a video

Every video is one text file in the `_posts` folder. In GitHub: open `_posts`, click **Add file > Create new file**, name it `YYYY-MM-DD-your-title.md`, paste this and edit it, then click **Commit changes**. The site updates in about a minute.

```markdown
---
title: Making a cedar bench
youtube_id: dQw4w9WgXcQ
tags: [woodworking, joinery]
description: Start to finish, hand tools only.
---

Notes, links and anything written goes here.
```

| Field | What it does |
| --- | --- |
| `title` | Shown on the card and the video page |
| `youtube_id` | The part after `v=` in a YouTube link. The thumbnail is picked up automatically |
| `vimeo_id` | The number in a Vimeo link. Vimeo posts also need a `thumbnail` |
| `thumbnail` | Optional for YouTube. Use a full link or a file in the `assets` folder, for example `/assets/bench.jpg` |
| `tags` | Used for the filter. For a tag with a space, write `["natural building"]` |
| `pinned: true` | Keeps the post first on the main page |
| `description` | Used for search results and link previews |

The date comes from the filename. A post dated in the future does not appear until that day.

## Rough cuts

Give a post the tag `rough-cuts` and it stays off the main page. It only appears when a visitor picks **Rough cuts** in the tag row. It is meant to lower the bar for posting unpolished work.

**Rough cuts are public.** Anyone can open them, they appear in the RSS feed, and the post file is visible in your public repository. Everything on a site like this is public. Do not use it for anything private. You can rename the tag or its label in `_config.yml`.

## Watching videos

On the home page, clicking a video plays it in a pop-up window over the page, so visitors keep their place and their selected tag. The pop-up closes with the X, the Esc key or a click outside it, and it has an "Open page" link to that video's own page. Set `home.popup_player: false` in `_config.yml` to open each video's page instead. Posts with no video set open their page as usual. A video's own page ends with a "More like this" list of other videos that share any of its tags.

## Email list

1. Pick an email service that gives you an embeddable signup form. Before you commit to one, check its free subscriber limit and confirm it lets you export your subscribers as a CSV file.
2. Copy the form's `action` address from its embed code into `email_list.form_action` in `_config.yml`. If the embed code has an email field with a different name, set `field_name`. If it has hidden fields, add them under `hidden_fields`. Set `email_list.style: outline` for an outlined Subscribe button instead of a filled one.
3. Leave `form_action` blank and the box disappears.

When someone subscribes, the site sends the signup in the background and shows a thank-you message on the page. Change the message with `email_list.thanks_message`. The page cannot read the service's reply, so it cannot tell a rejected signup from an accepted one. Test with your own address after you set it up.

**Example: MailerLite** (free for a small list, check their pricing page for the current limit). In MailerLite, create an embedded form, open its Overview page and use the **HTML code** tab. Copy the form's `action` address, then set:

```yaml
email_list:
  form_action: "https://assets.mailerlite.com/jsonp/ACCOUNT/forms/FORMID/subscribe"
  field_name: "fields[email]"
  hidden_fields: {ml-submit: "1", anticsrf: "true"}
```

- **Turn off reCAPTCHA** in the form's settings. This site's plain form cannot show it, so signups would fail while it is on.
- **Turn on double opt-in** for the account and for the form, so each subscriber confirms by email. New signups then show as "Unconfirmed" until they click the link. This keeps spam and typos out of your list.
- Delete your own test signups before you launch. They count toward the free limit.

Other services work the same way. Google Forms (saving to a Google Sheet) and Buttondown also give you a form address and a field name.

**Own your list.** Export your subscribers on a schedule, for example once a month, and keep the file somewhere you control. If you ever switch services, import that file into the new one and change the one line in `_config.yml`.

The RSS feed at `/feed.xml` lists new posts. Some email services can send an email each time a feed gets a new post.

## Tips and support

- **Tip button:** paste any payment or donation link into `support.tip_link`. A Stripe Payment Link, Ko-fi, Liberapay or PayPal link all work. Blank hides the button.
- **Ko-fi button:** fill in `support.kofi.page` with your Ko-fi page name (the part after `ko-fi.com/`). The sidebar and Support page then show Ko-fi's own button with their logo, and it replaces the plain tip button. You choose the button text and color with `support.kofi.text` and `support.kofi.color`. The button loads a script from ko-fi.com. If that script is blocked, visitors see a plain link to your Ko-fi page instead. If the button does not appear, use the page code from the snippet on Ko-fi's widgets page.
- **Monthly support:** paste a recurring payment link into `support.monthly_link`, for example a Ko-fi membership, a Stripe Payment Link or Liberapay. The Support page shows one button, labeled "Support for $1 / month" unless you change `support.monthly_label`. Set the price in your payment service, then make the label match. A Support link appears in the menu once any support link is set. To keep only the sidebar box and drop the Support page, set `support.page: false`. Change the box title with `support.heading`.
- **Managing a subscription:** if you use Stripe, turn on its customer portal and paste the link into `support.manage_link`.

The site only links out to payment pages. It does not know who has paid, so it cannot lock any content. Deliver perks outside the site, for example with an email to your supporters.

**Never put a secret key in this repository.** Anything starting with `sk_` or `rk_` is secret, and the repository is public. Payment links do not need keys.

## Home page intro and menu links

Write a few sentences in `index.md`, below the lines between the `---` marks, and they appear above the video grid. Leave it empty for no intro. To show an email address that is not sitting in plain text for spam bots, write `<button type="button" class="reveal-email" data-user="name" data-domain="example.com">show email</button>` in the intro. Clicking it turns into a link to name@example.com. For a button-styled link on its own line, put a blank line before it and add `{: .btn .inline}` right after it, like `[Book a call](https://example.com){: .btn .inline}`. Markdown works there.

A menu item whose `url` starts with `https://` opens in a new tab and shows a small arrow, so visitors know it leaves your site. Until you post a video, the home page shows the message in `home.empty_message`. Set it to `""` to show nothing.

## Testimonials

Visitors cannot post reviews on a static site, so you collect them and publish the ones you choose. Make a form (a Google Form works well) with a box for a few words, a name, and a required checkbox that says it is OK to share on your website. Paste its link into `testimonials.form_link` in `_config.yml` and a "Share a few words" link appears at the bottom of the About page. When someone sends you a quote, copy it into `_data/testimonials.yml`. Quotes appear on the About page, and the section stays hidden while the list is empty. Only post a quote with the person's permission.

## Browser tab icon

The small icon on the browser tab is a chili pepper by default. To change it, set `favicon` in `_config.yml`: type any emoji (for example `🌲`), or give the path to a square PNG or SVG you uploaded to the `assets` folder (for example `/assets/favicon.png`). Browsers keep old icons for a while, so a new one can take a refresh or two to show up.

## Optional extras

These are in the `look` section at the bottom of `_config.yml`. You can skip all of them.

| Setting | Choices |
| --- | --- |
| `font` | `helvetica` (default), `serif` or `system` |
| `accent_color` | A color such as `"#8a3b2f"`. Pick a dark one so the white button text stays readable. Blank keeps the default |
| `dark_mode` | `auto` follows the visitor's device (default), `light` or `dark` |

## Use your own domain, or run more than one site

Each site lives in its own repository, made with **Use this template**. Each repository can have its own address, so one GitHub account can run several sites.

1. In the repository, go to **Settings → Pages**, type your domain under **Custom domain** and save.
2. At your domain registrar, add DNS records. For a bare domain like `example.com`, add four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. For `www.example.com`, add a `CNAME` record pointing to `yourusername.github.io`. Changes can take up to a day. GitHub's page on custom domains has the current details.
3. In `_config.yml`, set `url` to your domain (for example `"https://example.com"`) and leave `baseurl` blank.
4. When the check passes, turn on **Enforce HTTPS** in Pages settings.

Add the domain in GitHub before you change DNS. Without a custom domain, a repository named something other than `yourusername.github.io` is served under a folder, so set `baseurl: "/repository-name"` and `url` to `https://yourusername.github.io`. If you already have a custom domain on your main `yourusername.github.io` site, your other sites appear under that domain unless they have a domain of their own.

## Costs

GitHub Pages is free for public repositories. A custom domain costs about $10 to $15 a year. Without one, your site lives at `yourusername.github.io`. Payment services charge their own processing fees, and email services are usually free only up to a subscriber limit.

## Moving your site

Your content is plain text files and video IDs, so it moves anywhere that runs Jekyll or any static site host. Your videos stay on YouTube or Vimeo. Your email list lives in your email service until you export it.

## Change the look

Font, accent color and dark mode are settings in `_config.yml` (see Optional extras). For anything else, the styles are in `assets/css/style.css`.

## Preview on your computer (optional)

You do not need this to publish. To preview changes locally, install Ruby, then run:

```
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`.

## License

MIT. See `LICENSE`. The license covers this template's code. Your videos, writing and images stay yours.
