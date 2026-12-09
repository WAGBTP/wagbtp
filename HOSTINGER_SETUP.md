# Mise en route des e-mails sur Hostinger — WAG-BTP

Ce document explique comment faire fonctionner l'envoi des e-mails une fois le site déployé sur Hostinger.

## Principe

Le formulaire de contact envoie deux e-mails via l'API Resend :

1. **Notification interne** → `contact.wagconstruction@gmail.com`
2. **Accusé de réception** → l'adresse saisie par le demandeur

L'expéditeur affiché est : `WAG BTP <contact@wagconstruction.fr>`.

## 1. Créer une clé API dans Resend

1. Aller sur https://resend.com
2. Se connecter au compte Resend de WAG-BTP
3. Aller dans **API Keys** → **Create API Key**
4. Choisir le type **Sending access**
5. Nommer la clé, par exemple `WAG-BTP Hostinger`
6. Copier la clé (elle commence par `re_`)

## 2. Vérifier le domaine `wagconstruction.fr` dans Resend

1. Dans Resend, aller dans **Domains** → **Add domain**
2. Saisir `wagconstruction.fr`
3. Resend fournit des enregistrements DNS à ajouter chez Hostinger (DKIM, SPF, etc.)
4. Ajouter ces enregistrements DNS dans le panneau Hostinger
5. Revenir dans Resend et cliquer sur **Verify**
6. Attendre que le statut passe en **Verified**

> **Important** : sans cette vérification, Resend refusera d'envoyer des e-mails depuis `contact@wagconstruction.fr`.

## 3. Configurer les variables de façon persistante

Le dossier `hbuilds/current` est remplacé à chaque déploiement. Il ne faut donc
jamais y conserver le fichier `.env`.

### Méthode SSH adaptée à ce site

Créer une seule fois le fichier privé à cet emplacement stable :

```bash
nano ~/domains/wagbtp.fr/.env
```

Ajouter :

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
MAIL_FROM_NAME="WAG BTP"
MAIL_FROM_EMAIL=contact@wagconstruction.fr
```

Puis protéger le fichier :

```bash
chmod 600 ~/domains/wagbtp.fr/.env
```

L'application charge automatiquement ce fichier si Hostinger ne lui fournit
pas déjà `RESEND_API_KEY`. Cet emplacement se trouve hors de `hbuilds/current`
et reste donc intact après les déploiements GitHub.

Si le fichier avait déjà été créé dans la version actuellement déployée, le
déplacer une seule fois :

```bash
mv ~/domains/wagbtp.fr/hbuilds/current/nodejs/.env ~/domains/wagbtp.fr/.env
chmod 600 ~/domains/wagbtp.fr/.env
```

### Alternative officielle dans hPanel

1. Ouvrir **Websites** puis le tableau de bord du site WAG-BTP
2. Ouvrir directement **Environment variables** dans la barre latérale du site
3. Ajouter les trois variables
5. Ajoutez les trois variables suivantes :

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
MAIL_FROM_NAME=WAG BTP
MAIL_FROM_EMAIL=contact@wagconstruction.fr
```

4. Enregistrer : Hostinger redéploie l'application et conserve ces valeurs pour
   les livraisons suivantes.

## 4. Paramètres de compilation dans hPanel

Dans **Déploiement depuis GitHub → paramètres de compilation** :

| Paramètre | Valeur |
|---|---|
| Durée d'exécution (runtime) | Node.js (pas Bun / « Chignon ») |
| Version Node.js | 22.x |
| Package manager | npm |
| Commande de build | `npm run build` |
| Dossier de sortie | `.output` |
| Fichier d'entrée | `server/index.mjs` |

> **Important** : le fichier d'entrée est relatif au dossier de sortie `.output`.
> - `src/server.ts` est un fichier source : il n'existe pas dans `.output`.
> - `.output/server/index.mjs` est cherché dans `.output/.output/...`.
>
> Dans les deux cas, le déploiement échoue avec « Entry file not found ».

Pour tester en local : `npm ci && npm run build && npm start` (port 3000, ou
`PORT=3999 npm start`).

Si le site a été déplacé sur un autre domaine (par exemple `wag-construction.com`),
placer le fichier `.env` persistant dans `~/domains/<domaine>/.env` ou utiliser les
variables d'environnement de hPanel.

## 5. Vérifier le déploiement du code

Assurez-vous que la dernière version du dépôt GitHub est bien déployée sur Hostinger :

- Si GitHub Actions est configuré : poussez sur la branche principale
- Si le déploiement Git est configuré dans hPanel : cliquez sur **Deploy**

La configuration du projet produit désormais explicitement une application
Node.js (`node-server`), qui est le format attendu par l'hébergement Hostinger.
Après le déploiement, le fichier suivant doit indiquer `"preset": "node-server"` :

```bash
cat ~/domains/wagbtp.fr/hbuilds/current/nodejs/nitro.json
```

Redémarrer ensuite l'application déployée :

```bash
touch ~/domains/wagbtp.fr/hbuilds/current/nodejs/tmp/restart.txt
```

## 6. Tester le formulaire

1. Ouvrir le site en production
2. Aller sur la page **Contact**
3. Remplir et envoyer une demande de devis
4. Vérifier que `contact.wagconstruction@gmail.com` reçoit la notification
5. Vérifier que l'adresse saisie dans le formulaire reçoit l'accusé de réception

## Variables récapitulatives

| Variable | Exemple | Obligatoire | Rôle |
|---|---|---|---|
| `RESEND_API_KEY` | `re_...` | Oui | Authentification Resend |
| `MAIL_FROM_NAME` | `WAG BTP` | Non (défaut : WAG BTP) | Nom de l'expéditeur |
| `MAIL_FROM_EMAIL` | `contact@wagconstruction.fr` | Non (défaut : contact@wagconstruction.fr) | Adresse d'expédition |

## Sécurité

- Ne jamais écrire `RESEND_API_KEY` dans le code source
- Ne jamais committer un fichier `.env` contenant la vraie clé
- Le fichier persistant doit rester hors de GitHub et être protégé avec `chmod 600`
- Hostinger stocke les variables hPanel chiffrées côté serveur

## Problèmes courants

| Symptôme | Cause probable | Solution |
|---|---|---|
| "RESEND_API_KEY n'est pas configurée" | Variable et fichier persistant manquants | Créer `~/domains/wagbtp.fr/.env`, puis redéployer |
| Envoi refusé par Resend | Domaine `wagconstruction.fr` non vérifié | Vérifier le domaine dans Resend |
| E-mail dans les spam | Authentification DKIM/SPF manquante | Vérifier les enregistrements DNS |
