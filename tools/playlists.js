// Lancé par GitHub : lit les playlists de playlists.txt et écrit docs/playlists.json
const fs = require("fs");
(async () => {
  const out = {};
  for (const line of fs.readFileSync("playlists.txt", "utf8").split(/\r?\n/)) {
    const m = !line.startsWith("#") && line.match(/(playlist|album)\/([A-Za-z0-9]{22})/);
    if (!m) continue;
    try {
      const page = await (await fetch(`https://open.spotify.com/embed/${m[1]}/${m[2]}`)).text();
      const json = page.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1];
      const e = JSON.parse(json).props.pageProps.state.data.entity;
      out[`${m[1]}:${m[2]}`] = { name: e.name || e.title, tracks: e.trackList.map(t => ({ uri: t.uri, title: t.title, artist: (t.subtitle || "").replace(/\u00a0/g, " ") })) };
      console.log("OK", out[`${m[1]}:${m[2]}`].name, e.trackList.length);
    } catch (error) { console.log("::warning::Playlist illisible : " + line); }
  }
  fs.writeFileSync("docs/playlists.json", JSON.stringify(out));
})();
