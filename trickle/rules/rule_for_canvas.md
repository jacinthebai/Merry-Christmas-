When working with HTML5 Canvas in this project:
- Always handle CORS for external images by setting `crossOrigin="anonymous"`.
- Use vector drawing for simple elements (like the hat) to ensure high quality at any resolution and avoid broken image links.
- Ensure `ctx.save()` and `ctx.restore()` are used when applying transformations.