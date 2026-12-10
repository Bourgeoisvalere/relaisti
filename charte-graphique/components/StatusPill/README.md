# StatusPill

Pastille qui donne l’état d’un contrôle dans un bilan TI, toujours avec un mot.

- **Conforme** : fond `ok-soft`, texte `ok`. Sur nuit : texte `signal` sur fond signal à 14 %.
- **À corriger** : fond `warn-soft`, texte `warn`. Sur nuit : texte orange clair sur fond orange à 16 %.
- **Typo** : `--font-mono` 500, 12 px, rembourrage 4 × 10 px, `radius-pill`.
- **Libellés** courts et concrets : « conforme », « en place », « à déployer », « à corriger », « jamais testé ».
- La couleur ne porte jamais seule l’information : le mot suffit à lire l’état.
