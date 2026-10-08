# Suryaprakash S — Mission Log portfolio

Static multi-page site (no build step). Three.js (r128), GSAP 3.12.5 + ScrollTrigger and Google Fonts load from CDNs.

| Page | File | 3D scene |
|---|---|---|
| Launch (home) | `index.html` | Wireframe planet, particle ring, satellites |
| Origin (about) | `about.html` | Torus-knot reactor core |
| Missions (work) | `work.html` | Asteroid field you fly through on scroll |
| Case study | `project.html?id=<id>` | Asteroid field |
| Trajectory | `journey.html` | Orbital system timeline |
| Transmit (contact) | `contact.html` | Wormhole tunnel |

- **Edit content** in `js/data.js`: projects, experience, education, skills, socials and the resume link.
- **Theme:** three themes, cycled by the header button: Void (black / orange-neon red / indigo glass, default), Ink (ink black / warm ivory / electric teal), Ivory (ivory / gold / atlas navy). The choice is remembered.
- **Preview locally:** `python3 -m http.server 8000` → http://localhost:8000
- **Deploy:** drag the folder onto Netlify (or `netlify deploy --prod --dir .`).
