// Unknown subdomains (for example aroza.freecvmaker.online, which carries spam backlinks from a
// previous owner of the domain) are rewritten here by vercel.json. 410 tells crawlers the URLs
// are gone for good; the body is empty and nothing is redirected to the real site.
// This only runs once *.freecvmaker.online is added as a domain on the Vercel project.
export default function gone(req, res) {
  res.statusCode = 410;
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.end();
}
