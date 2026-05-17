from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from torchvision import transforms, models
from PIL import Image
import torch
import torch.nn as nn
import json
import io
import os
import uuid
import bcrypt
from openai import OpenAI
from dotenv import load_dotenv
from database import get_db, init_db, UPLOADS_DIR

load_dotenv()

app = Flask(__name__)
CORS(app)
init_db()

openai_api_key = os.getenv("OPENAI_API_KEY")
openai_client = OpenAI(api_key=openai_api_key) if openai_api_key else None

# Charger les classes
with open("classes.json") as f:
    classes = json.load(f)

# Charger le modèle
device = torch.device("cpu")
model = models.mobilenet_v2(weights=None)
model.classifier[1] = nn.Linear(model.last_channel, len(classes))
model.load_state_dict(torch.load("plantscan_model.pth", map_location=device))
model.eval()

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

# ─── AUTH ───────────────────────────────────────────

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    hashed = bcrypt.hashpw(data["password"].encode(), bcrypt.gensalt())
    try:
        conn = get_db()
        conn.execute("INSERT INTO users (nom, email, password) VALUES (?, ?, ?)",
                     (data["nom"], data["email"], hashed.decode()))
        conn.commit()
        conn.close()
        return jsonify({"message": "✅ Compte créé !"})
    except:
        return jsonify({"error": "Email déjà utilisé"}), 400

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (data["email"],)).fetchone()
    conn.close()
    if user and bcrypt.checkpw(data["password"].encode(), user["password"].encode()):
        return jsonify({"id": user["id"], "nom": user["nom"], "email": user["email"]})
    return jsonify({"error": "Email ou mot de passe incorrect"}), 401

# ─── PREDICT ────────────────────────────────────────

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "Aucune image"}), 400

    file = request.files["image"]
    image_bytes = file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    tensor = transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        outputs = model(tensor)
        probs = torch.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probs, 1)

    classe = classes[predicted.item()]
    score = round(confidence.item() * 100, 2)

    # Sauvegarder la photo
    photo_name = f"{uuid.uuid4()}.jpg"
    photo_path = os.path.join(UPLOADS_DIR, photo_name)
    with open(photo_path, "wb") as f:
        f.write(image_bytes)

    # Conseils OpenAI
    conseil = get_conseil(classe)

    # Sauvegarder le scan
    user_id = request.form.get("user_id")
    conn = get_db()
    conn.execute(
        "INSERT INTO scans (user_id, classe, nom_fr, confiance, conseil, photo_path) VALUES (?, ?, ?, ?, ?, ?)",
        (user_id, classe, classe.replace("_", " "), f"{score}%", conseil, photo_name)
    )
    conn.commit()
    conn.close()

    return jsonify({"classe": classe, "confiance": f"{score}%", "conseil": conseil, "photo": photo_name})

def get_conseil(classe):
    if openai_client is None:
        return "Configurez OPENAI_API_KEY pour recevoir des conseils personnalisés."

    try:
        response = openai_client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{
                "role": "user",
                "content": f"La plante détectée est : {classe}. Donne 3 conseils courts et pratiques en français pour traiter ou prévenir ce problème. Réponds en bullet points."
            }],
            max_tokens=200
        )
        return response.choices[0].message.content
    except:
        return "Consultez un expert agricole pour plus de conseils."

# ─── SCANS ──────────────────────────────────────────

@app.route("/scans/<int:user_id>", methods=["GET"])
def get_scans(user_id):
    conn = get_db()
    scans = conn.execute(
        "SELECT * FROM scans WHERE user_id = ? ORDER BY date DESC", (user_id,)
    ).fetchall()
    conn.close()
    return jsonify([dict(s) for s in scans])

@app.route("/scans/<int:id>", methods=["DELETE"])
def delete_scan(id):
    conn = get_db()
    conn.execute("DELETE FROM scans WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "✅ Scan supprimé !"})

@app.route("/uploads/<filename>")
def serve_image(filename):
    return send_from_directory(UPLOADS_DIR, filename)

# ────────────────────────────────────────────────────

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)