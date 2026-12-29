#!/usr/bin/env python3
"""Construit le site DOFINI Productions dans site-final/."""
from pathlib import Path
import shutil, html, datetime

ROOT = Path(__file__).parent
SRC = ROOT / 'src'
DIST = ROOT / 'site-final'
BASE = 'https://dofini-productions-bf.netlify.app'
LASTMOD = '2026-12-29'

# slug -> (fichier source, dossier de sortie, PAGE, title, description)
PAGES = {
    'accueil': ('accueil.html', '', 'accueil',
        'DOFINI Productions — Audiovisuel, design & sérigraphie à Ouagadougou & Ziniaré',
        "Reportage photo et vidéo, design graphique, sérigraphie et formation à Ouagadougou et Ziniaré, Burkina Faso."),
    'services': ('services.html', 'services', 'services',
        'Services | DOFINI Productions',
        "Reportage photo & vidéo, design graphique, sérigraphie, montage, formation et conseil à Ouagadougou et Ziniaré."),
    'tarifs': ('tarifs.html', 'tarifs', 'tarifs',
        'Tarifs mariage, baptême, soutenance | DOFINI Productions',
        "Formules et tarifs photo & vidéo pour mariage, baptême et soutenance à Ouagadougou et Ziniaré."),
    'realisations': ('realisations.html', 'realisations', 'realisations',
        'Réalisations | DOFINI Productions',
        "Galerie de réalisations DOFINI Productions : identité visuelle, sérigraphie, design graphique, retouche et montage photo."),
    'reservation': ('reservation.html', 'reservation', 'reservation',
        'Réserver | DOFINI Productions',
        "Réservez votre prestation photo, vidéo, design ou sérigraphie en ligne auprès de DOFINI Productions."),
    'avis': ('avis.html', 'avis', 'avis',
        'Avis clients | DOFINI Productions',
        "Avis et témoignages clients de DOFINI Productions, publiés uniquement avec leur accord."),
    'merci': ('merci.html', 'merci', 'merci',
        'Merci | DOFINI Productions',
        "Votre demande a bien été envoyée. DOFINI Productions vous contacte rapidement."),
    'confidentialite': ('confidentialite.html', 'confidentialite', 'confidentialite',
        'Confidentialité | DOFINI Productions',
        "Politique de confidentialité de DOFINI Productions : données, durées, droits et droit à l'image."),
    'mentions-legales': ('mentions-legales.html', 'mentions-legales', 'mentions-legales',
        'Mentions légales | DOFINI Productions',
        "Mentions légales du site DOFINI Productions : éditeur, hébergement, propriété intellectuelle."),
    '404': ('404.html', '', '404',
        'Page introuvable | DOFINI Productions',
        "La page que vous cherchez n'existe pas ou a été déplacée."),
}

def nettoyage():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

def copier_assets():
    for d in ['css', 'js', 'fonts', 'img', 'data']:
        src = SRC / 'assets' / d
        dst = DIST / 'assets' / d
        if src.exists():
            shutil.copytree(src, dst)
        else:
            dst.mkdir(parents=True, exist_ok=True)

def rendre(slug, base_html):
    fichier, dossier, page, titre, desc = PAGES[slug]
    contenu = (SRC / 'pages' / fichier).read_text(encoding='utf-8')
    sortie = base_html
    sortie = sortie.replace('{{TITLE}}', html.escape(titre))
    sortie = sortie.replace('{{DESC}}', html.escape(desc, quote=True))
    sortie = sortie.replace('{{CANONICAL}}', BASE + ('/' if dossier == '' else '/' + dossier + '/'))
    sortie = sortie.replace('{{PAGE}}', page)
    sortie = sortie.replace('{{MAIN}}', contenu)
    sortie = sortie.replace('{{HEAD_EXTRA}}', '')
    chemin = DIST / dossier / 'index.html' if dossier else DIST / ('404.html' if slug == '404' else 'index.html')
    chemin.parent.mkdir(parents=True, exist_ok=True)
    chemin.write_text(sortie, encoding='utf-8')
    print('  +', chemin.relative_to(DIST))

def ecrire_robots():
    (DIST / 'robots.txt').write_text(
        "User-agent: *\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n", encoding='utf-8')

def ecrire_sitemap():
    urls = []
    for slug, (fichier, dossier, page, titre, desc) in PAGES.items():
        if slug == '404':
            continue
        loc = BASE + ('/' if dossier == '' else '/' + dossier + '/')
        urls.append(f"  <url><loc>{loc}</loc><lastmod>{LASTMOD}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>")
    xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n" + "\n".join(urls) + "\n</urlset>\n"
    (DIST / 'sitemap.xml').write_text(xml, encoding='utf-8')

def ecrire_redirects():
    (DIST / '_redirects').write_text("""# Anciennes URLs (.html) -> nouvelles URLs propres
/index.html         /                     301
/services.html      /services/            301
/tarifs.html        /tarifs/              301
/realisations.html  /realisations/        301
/reservation.html   /reservation/         301
/avis.html          /avis/                301
/confidentialite.html /confidentialite/   301
/merci.html         /merci/               301
""", encoding='utf-8')

def ecrire_headers():
    (DIST / '_headers').write_text("""/assets/*
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff

/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
""", encoding='utf-8')

def ecrire_netlify():
    tom = """[build]
  command = "python3 build.py"
  publish = "site-final"

[build.environment]
  PYTHON_VERSION = "3.12"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
    X-Content-Type-Options = "nosniff"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"

# Anciennes URLs (.html) -> nouvelles URLs propres
[[redirects]]
  from = "/index.html"
  to = "/"
  status = 301

[[redirects]]
  from = "/services.html"
  to = "/services/"
  status = 301

[[redirects]]
  from = "/tarifs.html"
  to = "/tarifs/"
  status = 301

[[redirects]]
  from = "/realisations.html"
  to = "/realisations/"
  status = 301

[[redirects]]
  from = "/reservation.html"
  to = "/reservation/"
  status = 301

[[redirects]]
  from = "/avis.html"
  to = "/avis/"
  status = 301

[[redirects]]
  from = "/confidentialite.html"
  to = "/confidentialite/"
  status = 301

[[redirects]]
  from = "/merci.html"
  to = "/merci/"
  status = 301
"""
    (ROOT / 'netlify.toml').write_text(tom, encoding='utf-8')

def main():
    nettoyage()
    base_html = (SRC / 'base.html').read_text(encoding='utf-8')
    print('Génération des pages :')
    for slug in PAGES:
        rendre(slug, base_html)
    copier_assets()
    ecrire_robots()
    ecrire_sitemap()
    ecrire_redirects()
    ecrire_headers()
    ecrire_netlify()
    print('Terminé. Dossier :', DIST)

if __name__ == '__main__':
    main()
