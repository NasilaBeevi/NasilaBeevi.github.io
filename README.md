# Portfolio of Nasila Beevi Anchudikkal

## Files
    index.html          page content
    style.css           design
    script.js           menu, back-to-top, project links
    assets/resume.pdf   the file behind "Download resume"
    assets/images/      photo and project screenshots

## Run locally
Unzip and double-click index.html. Or, in this folder, run `python -m http.server 8000` and open http://localhost:8000

## Publish on GitHub Pages
You already have the repository NasilaBeevi.github.io, so your address stays https://nasilabeevi.github.io

1. Back up first: open the repository, then Code > Download ZIP (your current site has certificate images inside it).
2. Click Add file > Upload files. Drag in the CONTENTS of this folder (index.html must be at the top level, not inside a folder).
3. Commit changes. This replaces the old index.html.
4. Settings > Pages > Deploy from a branch > main, / (root) > Save.
5. Wait a few minutes, then open the site and refresh.

Starting from nothing: on GitHub choose New repository, name it `YourUsername.github.io`, make it Public, then follow steps 2 to 5.

Custom domain (only if you own one): Settings > Pages > Custom domain, enter it, then add the DNS records GitHub's Pages documentation lists at your domain provider. Update the canonical link in index.html too.

## Update the site
- Resume: replace assets/resume.pdf, keeping the same name.
- Contact details: search index.html for the old value and replace every occurrence (the footer and Contact section; the phone also appears in a tel: link).
- Project links: edit REPOS in script.js and the matching href in index.html.
- New project: copy one `<article class="project">...</article>` block in index.html, paste it, edit the text, give it a new data-repo name and add that name to script.js. Put screenshots in assets/images/. If there is no repository yet, replace the button with `<p class="ph">Repository link to be added</p>`.
- Add only what you have completed and can explain in an interview.
