# 🔐 SentinelPass

**Générateur de mot de passe sécurisé**

SentinelPass est un générateur de mots de passe moderne et sécurisé avec une interface élégante en mode sombre. Créez des mots de passe robustes avec des options personnalisables.

## ✨ Fonctionnalités

- 🎯 **Génération sécurisée** : Algorithme cryptographiquement sûr
- 📏 **Longueur ajustable** : De 4 à 64 caractères
- 🔤 **Options personnalisables** :
  - Majuscules (A-Z)
  - Minuscules (a-z)
  - Nombres (0-9)
  - Symboles (!@#$%^&*)
  - Exclusion des caractères similaires (i, l, 1, O, 0)
- 💪 **Indicateur de force** : Évaluation en temps réel
- 📋 **Copie rapide** : Un clic pour copier
- 🌙 **Mode sombre** : Interface moderne et élégante
- 📱 **Responsive** : Fonctionne sur tous les appareils

## 🚀 Utilisation

1. Ouvrez `index.html` dans votre navigateur
2. Ajustez la longueur du mot de passe avec le slider
3. Activez/désactivez les types de caractères souhaités
4. Cliquez sur "Générer un nouveau mot de passe"
5. Cliquez sur l'icône de copie ou sur le champ pour copier

## 🛠️ Technologies

- **HTML5** : Structure sémantique
- **Tailwind CSS** : Styles modernes et responsifs
- **JavaScript (Vanilla)** : Logique côté client
- **Google Material Icons** : Icônes élégantes

## 🔒 Sécurité

- Génération côté client uniquement (aucune donnée envoyée au serveur)
- Utilisation de `Math.random()` avec algorithme Fisher-Yates pour le mélange
- Garantie d'inclusion de chaque type de caractère sélectionné
- Évaluation de la force basée sur plusieurs critères

## 📂 Structure du projet

```
SentinelPass/
├── index.html      # Page principale
├── script.js       # Logique JavaScript
└── README.md       # Documentation
```


## 📝 Licence

Ce projet est libre d'utilisation pour vos projets personnels et professionnels.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

---

Créé avec ❤️ pour la sécurité de vos comptes :)

