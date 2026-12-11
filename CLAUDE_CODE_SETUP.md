# Setting up the repo (prompt for Claude Code)

Paste this into Claude Code from the unzipped `website-glass` folder:

> Create a new **public** GitHub repo called `website-glass` in the Lunar org (ask me which org if you're not sure), with the description "Lunar website glass: hero glass, 3D scroll handover and feature panel glass, served to Webflow via jsDelivr." Initialize git in this folder, commit everything (node_modules is already ignored; dist/ must be committed), push to `main`, then create and push the tag `v0.1.0`. Check that https://cdn.jsdelivr.net/gh/<org>/website-glass@v0.1.0/dist/lunar-glass.js returns the file, and tell me the final URL.

Before it's public, check that nothing private is in the folder: it should only hold the website front-end code listed in the README.
