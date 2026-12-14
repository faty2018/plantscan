# 🌿 PlantScan Maroc

Application mobile de reconnaissance et détection de maladies des plantes, développée dans le cadre d'un Projet de Fin d'Année (PFA) à l'EMSI.

---

## 👩‍💻 Réalisatrices

- **Tayebi Fatima Zahra**

---

## 📱 Description

PlantScan Maroc permet à l'utilisateur de :
- 📸 Prendre une photo d'une feuille de plante
- 🤖 Identifier automatiquement la plante et détecter sa maladie grâce à l'IA
- 💡 Recevoir des conseils personnalisés générés par OpenAI
- 📂 Consulter l'historique de ses scans avec les photos
- 👤 Gérer son compte utilisateur

---

## 🛠️ Stack technique

| Couche | Technologie |
|---|---|
| Frontend mobile | React Native (Expo) |
| Backend | Python + Flask |
| Modèle IA | MobileNetV2 — Transfer Learning (PyTorch) |
| Dataset | PlantVillage (Kaggle) |
| Base de données | SQLite |
| Conseils IA | OpenAI API (GPT-3.5-turbo) |
| Entraînement | Google Colab (GPU T4) |

---

## 📁 Structure du projet

```
plantscan-maroc/
│
├── backend/
│   ├── app.py              → API Flask principale
│   ├── database.py         → Gestion SQLite
│   ├── classes.json        → Liste des 15 classes
│   ├── plantscan_model.pth → Modèle entraîné
│   ├── requirements.txt    → Dépendances Python
│   └── uploads/            → Photos des scans sauvegardées
│
├── frontend/
│   ├── App.js              → Navigation principale
│   ├── src/
│   │   └── config.js       → Configuration API URL
│   └── screens/
│       ├── LoginScreen.js
│       ├── HomeScreen.js
│       ├── ScannerScreen.js
│       ├── HistoriqueScreen.js
│       └── ProfilScreen.js
│
└── README.md
```

---

## 🚀 Lancement du projet

### Prérequis
- Python 3.10+
- Node.js 18+
- Expo Go (sur téléphone Android/iOS)

### Backend

```bash
cd backend
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py
```

Pour activer les conseils personnalisés, copiez `backend/.env.example` en
`backend/.env` et remplacez la valeur de `OPENAI_API_KEY`. Le fichier `.env`
local est ignoré par Git. Sans clé, l'API démarre quand même, mais les conseils
personnalisés ne sont pas disponibles.

Le serveur tourne sur `http://0.0.0.0:5000`

### Frontend

```bash
cd frontend
npx expo start --clear
```

Scannez le QR code avec Expo Go 📱

> ⚠️ Mettez à jour l'IP dans `frontend/src/config.js` avec l'IP de votre machine

---

## 🤖 Modèle IA

- **Architecture** : MobileNetV2 pré-entraîné sur ImageNet
- **Technique** : Transfer Learning + Fine-tuning
- **Dataset** : PlantVillage — 20 638 images
- **Classes** : 15 maladies/états de plantes
- **Précision** : ~95%
- **Entraînement** : Google Colab (GPU T4), 5 epochs

---

## 🌿 Classes détectées

Le modèle reconnaît 15 classes incluant :
- Tomate : Early Blight, Late Blight, Healthy...
- Poivron : Bacterial Spot, Healthy
- Pomme de terre, Maïs, et autres cultures

---

## 📊 Fonctionnalités

- ✅ Authentification (inscription / connexion)
- ✅ Scanner une plante via caméra ou galerie
- ✅ Détection de maladie avec score de confiance
- ✅ Conseils personnalisés via OpenAI
- ✅ Historique des scans avec photos
- ✅ Page profil avec statistiques
- ✅ Déconnexion

---

## 📦 Dépendances backend

```
flask
flask-cors
torch
torchvision
pillow
bcrypt
openai
```

---

## 🇲🇦 Contexte

Ce projet s'inscrit dans une démarche d'**agri-tech marocaine**, visant à aider les agriculteurs locaux à détecter rapidement les maladies de leurs cultures via un smartphone, réduisant ainsi les pertes agricoles.

---

## ⚠️ Disclaimer

Les résultats fournis par l'application sont indicatifs. Il est recommandé de consulter un expert agricole pour confirmer tout diagnostic.
