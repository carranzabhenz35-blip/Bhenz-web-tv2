# BHENZFLIX TV — Premium Vercel Template

Updated with HLS.js support for `.m3u8` streams.

## Deploy
Upload `index.html`, `style.css`, `app.js`, and `README.txt` to GitHub, then deploy the repository on Vercel.

## Add streams
Edit `app.js` and put only stream URLs you own or are authorized to distribute:

{ name:"My Channel", cat:"Live TV", url:"https://your-authorized-server/live.m3u8", desc:"HD Live" }

The browser must also be allowed to access the stream (CORS may be required).
