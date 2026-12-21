# Données

`positions/` contient les lieux placés à la main sur le fac-similé de Miller.

| Fichier | Contenu |
| --- | --- |
| `point_layer.geojson` | 144 stations (points) |
| `polygon_layer.geojson` | 88 vignettes : villes, montagnes, fleuves, thermes, ports |
| `point_layer.qmd` | Métadonnées QGIS |

**Les coordonnées sont des pixels de l'image** (46 380 × 2 953, origine en bas à gauche), pas des coordonnées géographiques. Les fichiers déclarent pourtant `EPSG:2154` (Lambert-93) : c'est un réglage de QGIS, à ignorer. Ne pas reprojeter ces fichiers.

Contrôle : `python3 scripts/check_data.py`. Il signale aujourd'hui 7 polygones sans nom, à compléter.
