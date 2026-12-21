# Table de Peutinger

Carte interactive de la Table de Peutinger : les lieux de la carte antique, leurs noms et leurs sources archéologiques.

## Lancer le site actuel

```bash
./scripts/fetch-tabula.sh        # une seule fois : image de 40 Mo
python3 -m http.server 8000      # depuis la racine du dépôt
```

Puis ouvrir <http://localhost:8000/legacy/>.

## Organisation

| Dossier | Contenu | État |
| --- | --- | --- |
| `legacy/` | Site Leaflet d'origine, qui sert de référence jusqu'à son remplacement | En service |
| `data/positions/` | Positions des lieux, saisies à la main ([détails](data/README.md)) | En service |
| `frontend/` | Site Astro, carte en composant React | À venir |
| `contracts/` | le(s) contrat(s) entre API et frontend | À venir |
| `api/` | API FastAPI en lecture seule | À venir |
| `db/` | Migrations PostgreSQL + PostGIS | À venir |
| `crawlers/` | Collecte des sources, un paquet par source | À venir |
| `infra/` | Infrastructure AWS, en Terraform | À venir |
| `docs/` | Documentation diverse | |

## Droits

Conçu par Dorian Antoine. La licence du code et des données reste à choisir ; en attendant, tous droits réservés.
