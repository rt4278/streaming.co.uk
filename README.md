# streaming.co.uk

Landing page offering streaming.co.uk and streaming.uk for sale as a pair. Built with Astro.

## Work on it

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Before going live

1. **Offer form:** create a form at formspree.io and put its address in `src/config.ts`.
2. **GitHub Pages:** repository Settings → Pages → Source: "GitHub Actions". Set the custom domain to `streaming.co.uk`.
3. **DNS:** at the registrar, point the apex `streaming.co.uk` at the GitHub Pages addresses listed in GitHub's "Managing a custom domain" guide, and `www` at `rt4278.github.io`.
4. **streaming.uk:** forward it to `https://streaming.co.uk`.
5. **Check the terms of sale** on the page: they are draft wording for you to approve.

Every push to `main` rebuilds and deploys the site.
