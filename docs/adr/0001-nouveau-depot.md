# 1. Repartir d'un nouveau dépôt dans l'organisation

**Statut :** accepté

## Contexte

Le projet vivait dans le dépôt personnel `DodoRmeur1/TableDePeutinger` et dans deux forks. Une image de 40 Mo et une extension inutilisée formaient presque tout l'historique (41 Mo).

## Décision

Créer un dépôt neuf dans l'organisation, avec l'historique du dépôt d'origine nettoyé de `src/Tabula_Peutingeriana_Miller.jpg` et de `plugins/leaflet-search-master/`. Le site d'origine est conservé dans `legacy/`.

## Conséquences

- Les commits gardent leur auteur, leur date et leur message, mais changent d'identifiant 
- Le dépôt pèse environ 1 Mo. L'image s'installe avec `scripts/fetch-tabula.sh`.
- Ce script télécharge l'image depuis l'ancien dépôt : **l'archiver, ne pas le supprimer**, tant que l'image n'est pas sur S3.
- Personne ne doit fusionner une branche de l'ancien dépôt dans le nouveau : les historiques n'ont plus de commit commun.
