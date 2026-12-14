---
title: How posts work on this site
date: 2026-12-13
summary: A draft that only shows up while running the site locally. Delete it once you've published your first real post.
draft: true
---

This post is a draft, so it only appears when you run `npm run dev`. It never ships to the live site.

## Writing a post

Open `/admin` on the live site, sign in with GitHub and press **New Post** under Writing. Fill in the title, date and body, then publish. The editor commits the post to the repository and the site rebuilds in a minute or two.

## Photos and videos

- **Cover image.** Shows at the top of the post and as the thumbnail in lists.
- **Photos and videos.** Add as many as you like, each with an optional caption. Images become a gallery under the post; `.mp4` and `.webm` files become players.
- **Inside the text.** Use the image button in the editor to drop a photo between paragraphs.

Keep videos under about 50 MB. GitHub refuses files over 100 MB, so for anything longer, upload to YouTube and paste the link.
