# Relais TI

L’expertise TI des grandes entreprises, adaptée aux PME et aux particuliers.

Relais TI prend le relais d’un service informatique absent : cybersécurité, développement web et mobile, réseau, support et intégration de l’IA. Cette charte part du symbole, un carré bleu qui porte un R et un point vert, et en tire tout le reste : couleurs, arrondis, typographie, ton et composants.

## Principes

1. **Précis.** Une information technique est toujours exacte et vérifiable : des normes réelles (MFA, 3-2-1, SPF, DKIM, DMARC, Loi 25), pas de jargon gratuit.
2. **Rassurant.** Le point vert du logo signifie « connexion établie, tout fonctionne ». Le vert est réservé à ce qui va bien ; l’orange à ce qui reste à faire.
3. **Direct.** Une page, une action : demander le diagnostic gratuit de 30 minutes. Pas de détour, pas d’intermédiaire.

## Le logo

### Concept

Le symbole réunit deux idées. Le **R** de Relais, tracé d’un seul trait comme un câble, dont la jambe repart vers la droite pour passer le relais. Le **point signal** vert, en haut à droite, comme le voyant d’un équipement réseau qui confirme que la liaison est active. Le carré arrondi évoque un appareil, une tuile d’application, un module fiable.

### Construction

- Grille de 32 × 32 unités.
- Carré : 32 × 32, arrondi de 9 unités (28 % du côté), rempli de `relais-blue`.
- R : trait de 2,4 unités, extrémités et jonctions arrondies, en blanc. Fût de (9, 21) à (9, 11) ; boucle de 6 unités de large et 7 de haut ; jambe de (15, 18) à (19, 21).
- Point : cercle de rayon 2,2 centré en (23,5 ; 11), en `signal`.
- Le rapport 9/32 de l’arrondi est repris par `radius-xl` sur les grands blocs.

### Versions

| Fichier | Quand l’utiliser |
| --- | --- |
| `relais-ti-symbole-couleur.svg` | Version principale, sur fond clair (bg, surface, blanc) et sur nuit. |
| `relais-ti-symbole-nuit.svg` | Quand le bleu Relais est déjà très présent autour (bandeau bleu, objet promotionnel bleu). |
| `relais-ti-symbole-inverse.svg` | Sur photo sombre ou fond de couleur autre que nuit : carré blanc, R nuit, point bleu. |
| `relais-ti-symbole-une-couleur.svg` | Impression une couleur, gravure, tampon, télécopie : R et point évidés. |

### Signature horizontale

Symbole + « Relais TI » en Bricolage Grotesque 800, interlettrage −0,02 em. La hauteur du symbole égale 1,5 fois la hauteur des capitales du nom ; l’écart entre symbole et nom vaut un tiers de la largeur du symbole. Nom en `ink` sur fond clair, en `on-nuit` sur nuit. Le composant **Logo** montre les trois montages.

### Zone de protection et tailles

- Laisser autour du symbole un espace libre égal à **un quart de sa largeur** (8 unités sur 32).
- Taille minimale : **16 px** à l’écran (favicon), **8 mm** à l’impression. Sous 24 px, utiliser le symbole seul, sans le nom.

### À ne pas faire

- Changer les couleurs du symbole hors des quatre versions.
- Déplacer, agrandir ou recolorer le point (il ne devient jamais rouge ou orange : il signale que tout va bien).
- Étirer, incliner, ajouter une ombre, un contour ou un dégradé.
- Poser la version couleur sur le bleu Relais : utiliser la version nuit.
- Écrire « Relais IT », « RelaisTI » ou « RELAIS TI » : le nom s’écrit toujours **Relais TI**.

## Couleurs

Trois couleurs viennent directement du logo et font l’identité : **bleu Relais**, **nuit** et **signal**. Les autres servent l’interface.

| Rôle | Jeton | Clair | Sombre | Règle |
| --- | --- | --- | --- | --- |
| Identité | `relais-blue` | #2E59F0 | #2E59F0 | Symbole, bouton principal, grands aplats. Texte blanc dessus. |
| Identité | `nuit` | #081A33 | #081A33 | Hero, bandes foncées, pied de page. |
| Identité | `signal` | #8EF0C8 | #8EF0C8 | Point du logo et petites touches sur fond foncé. Jamais de texte sur fond clair. |
| Accent | `accent` | #2E59F0 | #8EA9FF | Liens, sur-titres, icônes, focus. |
| Accent | `relais-blue-300` | #8EA9FF | #8EA9FF | Accent sur nuit. |
| Fond | `bg`, `surface` | #F2F5F9, #FFFFFF | #070F1C, #0D1A2D | Page, puis cartes et formulaires. |
| Texte | `ink`, `muted` | #0A1628, #4D5C72 | #E6ECF5, #9AA9BE | Principal, secondaire. |
| État | `ok`, `warn`, `danger` | #0B7F5E, #A85E0A, #C23A3A | #41C99D, #F0A651, #FF7A7A | Conforme, à corriger, erreur. |

**Proportions conseillées** sur une page : 60 % fonds clairs (`bg`, `surface`), 25 % `nuit`, 10 % `relais-blue`, 5 % accents et états. Le vert `signal` reste une étincelle.

Le vert (`ok`) et l’orange (`warn`) se distinguent aussi par la luminosité et toujours par un mot (« conforme », « à corriger ») : la couleur seule ne porte jamais l’information.

## Typographie

| Rôle | Police | Usage |
| --- | --- | --- |
| Titres | **Bricolage Grotesque**, 700 à 800 | Titres de hero et de section, nom de la marque. Interlettrage resserré. |
| Texte | **Geist**, 400 à 600 | Paragraphes, formulaires, boutons secondaires. |
| Utilitaire | **Geist Mono**, 500 | Sur-titres en capitales, pastilles d’état, valeurs techniques. |

Les trois polices sont gratuites sur Google Fonts. Échelle : `display-xl` 64, `display-l` 44, `title` 22, `lead` 19, `body` 17, `small` 14, `data` 13, `kicker` 12. Les titres utilisent `text-wrap: balance`, le texte courant ne dépasse pas 65 caractères de large.

Le **sur-titre** est la signature typographique de la marque : Geist Mono 12 px en capitales, interlettrage 0,1 em, couleur `accent`, précédé d’un trait de 22 × 2 px de la même couleur. Exemple : « — DIAGNOSTIC GRATUIT · 30 MIN ».

## Voix et ton

On s’adresse à un dirigeant de PME pressé, ou à un particulier inquiet, qui n’a pas d’expert sous la main.

- **Résultats d’affaires d’abord**, technique ensuite. On dit ce que ça change : du temps gagné, un risque réduit, une panne évitée.
- **Vouvoiement**, phrases courtes, verbes actifs.
- **Un terme technique s’explique en une ligne** la première fois qu’il apparaît.
- **Pas de promesse absolue** (« zéro risque », « 100 % sécurisé ») : on parle de risque réduit, de continuité assurée.
- **Pas de nom de concurrent** : on dit « les grandes firmes-conseils ».

| À écrire | À éviter |
| --- | --- |
| « Vos sauvegardes n’ont jamais été testées. On le fait ensemble en 30 minutes. » | « Nous offrons des solutions de résilience de données de nouvelle génération. » |
| « Vous parlez directement à l’expert qui installe la solution. » | « Notre équipe dédiée de spécialistes passionnés vous accompagne. » |
| « Moins de coupures, au bureau comme à distance. » | « Zéro coupure garantie. » |

Les boutons disent exactement ce qui se passe : « Planifier un diagnostic gratuit (30 min) », « Envoyer ma demande ». Les messages d’erreur disent quoi corriger : « Il manque une information : vérifiez les champs en orange. »

## Iconographie

- Icônes au trait, grille de 24 px, trait de 2 px, extrémités et jonctions arrondies, comme le R du logo.
- Couleur `accent`, posées dans une tuile `accent-soft` de 52 px, arrondi 14 px.
- Un seul motif par icône, sans remplissage décoratif. Pas d’émoji.
- Motif de fond autorisé : une grille de points ou un réseau de nœuds reliés, en `relais-blue-300` sur nuit, avec quelques nœuds en `signal`.

## Mise en page

- Largeur de contenu : 1200 px au plus, marges latérales de 20 px minimum (`space-4` sur téléphone).
- Sections espacées de `space-24` sur ordinateur, `space-16` sur téléphone.
- Alternance de bandes : fond clair, puis `nuit` pour les moments forts (hero, démarche, contact).
- Cartes : `surface`, filet `line`, arrondi `radius-lg`, sans ombre. L’ombre `shadow-lift` est réservée à un seul élément posé sur nuit.
- Boutons et pastilles en pilule (`radius-pill`) ; champs en `radius-md`.

## Composants

- **Logo** : symbole seul et signatures horizontales sur fond clair et sur nuit.
- **Button** : principal, secondaire, et principal sur nuit.
- **StatusPill** : pastilles d’état des bilans (« conforme », « à corriger »).

## Applications

- **Signature courriel** : symbole 32 px, nom en gras, fonction, téléphone, `relaisti.ca`. Aucune image de fond.
- **Carte d’affaires** : recto nuit avec symbole couleur et grille de points ; verso blanc, texte `ink`, coordonnées en Geist.
- **Favicon et réseaux sociaux** : symbole couleur seul, sur fond transparent ou `bg`.
