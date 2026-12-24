# Muhammad Faheem, resume website

A static one page resume site. No build step and no dependencies, so it works on GitHub Pages as is.

## Files

- `index.html`: the whole page, and where all your content lives
- `assets/css/style.css`: styles, with light and dark themes
- `assets/js/main.js`: theme toggle, mobile menu, active menu link
- `assets/Muhammad_Faheem_Resume.pdf`: the file behind the "Download resume" button
- `404.html`: page shown for broken links (if your repository is not named `faheem77.github.io`, add the repository name to the two paths in this file, for example `/resume/assets/css/style.css`)
- `.nojekyll`: tells GitHub Pages to serve the files exactly as they are

## Deploy on GitHub Pages

1. **Create the repository.** On github.com click New repository.
   - For the address `https://faheem77.github.io`, name it exactly `faheem77.github.io`.
   - For any other name, such as `resume`, the site will live at `https://faheem77.github.io/resume/`.
   - Make it Public.

2. **Put the files in it.** Keep the project folder outside iCloud synced folders such as Documents, because iCloud can damage the hidden `.git` folder. For example, use `~/dev`.

   ```bash
   cd ~/dev/faheem-resume-site
   git init
   git add .
   git commit -m "Add resume website"
   git branch -M main
   git remote add origin https://github.com/faheem77/faheem77.github.io.git
   git push -u origin main
   ```

   Change the repository name in the `origin` address if you chose a different one. You can also drag and drop the files in the GitHub web interface (Add file, then Upload files). Include the `assets` folder and the `.nojekyll` file.

3. **Turn on Pages.** In the repository go to Settings, then Pages. Under Build and deployment choose Deploy from a branch, select the `main` branch and the `/ (root)` folder, and click Save.

4. **Wait a minute or two**, then open your site address. The first deploy can take a few minutes. The Actions tab shows progress.

## Make it yours

- **Text:** edit `index.html`. Each section is a clearly named block.
- **Resume PDF:** replace `assets/Muhammad_Faheem_Resume.pdf` with a newer file, keeping the same name.
- **Phone number:** left out on purpose, because anything on a public page can be collected by scrapers. Add it to the Contact section only if you want it public.
- **Colors:** all colors are in `assets/css/style.css`, with a light and dark value in each `light-dark()` pair.
- **Custom domain:** buy a domain, add it in Settings, Pages, Custom domain, and set the DNS records GitHub shows you.
- **Link previews:** after you know your final address, add `<meta property="og:url" content="https://your-address">` to the head of `index.html`.

## Update later

```bash
git add .
git commit -m "Update resume site"
git push
```

The site updates automatically within a minute or two.
