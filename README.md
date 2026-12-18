# Inventaire Divers • Version d’essai 1.0

## Installer sur GitHub Pages

1. Décompressez l’archive sur votre ordinateur. Ouvrez le dossier obtenu.
2. Sur [GitHub](https://github.com/new), créez le dépôt public **Inventaire_Divers** ou ouvrez le dépôt de ce nom. Si vous avez déjà un site dans ce dépôt, sauvegardez ses fichiers avant de les remplacer.
3. Choisissez **Add file → Upload files** ou **uploading an existing file** pour un dépôt vide. Déposez les cinq fichiers ensemble à la racine du dépôt. Le fichier index.html doit être directement visible au premier niveau, sans dossier intermédiaire. Ne déposez ni le ZIP ni vos photos.
4. Cliquez sur **Commit changes** pour enregistrer sur la branche principale.
5. Ouvrez **Settings → Pages**. Sélectionnez **Deploy from a branch**, la branche contenant les fichiers (généralement main), puis **/ (root)**. Cliquez sur **Save**.
6. Après publication, ouvrez le lien indiqué dans Pages. Adresse habituelle : https://VOTRE-IDENTIFIANT.github.io/Inventaire_Divers/
7. Sur Android, ouvrez ce lien avec Chrome. Attendez la mention « Hors ligne disponible ». Dans le menu ⋮, choisissez l’ajout à l’écran d’accueil si proposé. Testez le lancement en mode avion avant l’inventaire. Si le navigateur a vidé le cache, reconnectez-vous et rechargez la page.

[Documentation officielle GitHub Pages](https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Essai avant publication

Ouvrez index.html sur votre PC avec un navigateur récent puis choisissez une image. L’ouverture directe utilise le traitement intégré. Le cache hors ligne du site nécessite la publication HTTPS. Les autres fichiers sont sw.js (cache), manifest.webmanifest (paramètres), icone.svg (icône) et README.md (ce guide). Aucun serveur de calcul, compte utilisateur ou clé API nécessaire.

## Compter

Prenez une photo nette, de face, sans couper les pièces. Pour pointer précisément, zoomez avec + et faites défiler. Le pourcentage indique le grossissement par rapport à la largeur de la fenêtre.

- **Tubes** — Touchez le centre sombre d’une ouverture complète. Le programme extrait les régions sombres de dimensions similaires. Commencez avec le seuil 65. Un changement de seuil relance le calcul tant que le modèle reste actif. Les zones sombres touchant le cadre sont exclues. Une ombre peut être comptée par erreur.
- **Cartons** — Zoomez. Sur la même verticale, visez le creux sombre de la grande ondulation de la première plaque, de la deuxième, puis de la dernière de la pile compacte. Le pas est recalculé en suivant les contrastes. Les plaques isolées se rajoutent ensuite au toucher. Évitez les espaces irréguliers ou des rangées inclinées.
- **Bois** — Indiquez le nombre de colonnes et de rangées. Touchez les centres des pièces aux quatre coins du bloc dans le sens horaire depuis le haut gauche. Cela dessine une grille, sans détection des cases vides. Utilisez « Ajouter un bloc » pour la suite. Sur une pile avec une case manquante, visez son centre théorique puis retirez le numéro superflu.
- **Pièces en perspective** — Pour une seule file rectiligne de pièces identiques jointives, pointez les centres des pièces 1, 2, avant-dernière et dernière. Le nombre est estimé en divisant la distance entre les deux extrémités par la moyenne géométrique des deux espacements mesurés, puis en ajoutant un. Une petite erreur de pointage peut décaler tout le résultat.
- **Manuel** — Touchez les pièces une à une.

Après détection, touchez un numéro pour le supprimer ou un espace libre pour ajouter un repère. « Annuler » revient en arrière. Les nouvelles détections remplacent les repères, sauf en mode grille qui les additionne. Les ajouts sont numérotés à la suite.

## Conserver le résultat

1. Vérifiez visuellement chaque repère. Téléchargez la photo numérotée avant d’en ouvrir une autre. Le plus grand côté est limité à 2 400 pixels.
2. Saisissez une référence et, si utile, un emplacement. Validez. Deux validations sur une même référence s’additionnent. Pour rectifier un relevé déjà enregistré, supprimez l’ancien avec × avant de revalider.
3. Exportez régulièrement le CSV (UTF-8, séparateur point-virgule). Importez la colonne Référence comme texte dans Excel pour préserver les zéros initiaux.

Le code est public. L’application n’envoie ni photos ni relevés à GitHub. Les relevés demeurent dans le stockage local du navigateur, sans sauvegarde distante. Les autres applications du même domaine peuvent partager ce stockage. Évitez la navigation privée. Un changement de navigateur ou la suppression des données peut effacer l’historique.

## Limites

Prototype de comptage assisté. Les traitements sont en JavaScript local. Il n’y a pas de reconnaissance universelle, de synchronisation, de lecture QR ou de gestion multi-utilisateur. Vérifiez les résultats sur des lots dénombrés manuellement avant tout usage en stock.
