import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev_secret')

MONGODB_URI = os.getenv('MONGODB_URI')
if not MONGODB_URI:
    raise RuntimeError("MONGODB_URI not set in environment")

client = MongoClient(MONGODB_URI)
db = client.get_default_database()
todos_collection = db.todos

def serialize_todo(doc):
    return {
        "id": str(doc["_id"]),
        "title": doc["title"],
        "completed": doc.get("completed", False),
        "created_at": doc.get("created_at")
    }

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/api/todos", methods=["GET"])
def list_todos():
    docs = todos_collection.find().sort("_id", -1)
    todos = [serialize_todo(d) for d in docs]
    return jsonify(todos), 200

@app.route("/api/todos", methods=["POST"])
def create_todo():
    data = request.json
    title = data.get("title", "").strip()
    if not title:
        return jsonify({"error": "title is required"}), 400
    doc = {"title": title, "completed": False}
    res = todos_collection.insert_one(doc)
    new_doc = todos_collection.find_one({"_id": res.inserted_id})
    return jsonify(serialize_todo(new_doc)), 201

@app.route("/api/todos/<todo_id>", methods=["PUT"])
def update_todo(todo_id):
    data = request.json
    update = {}
    if "title" in data:
        title = data.get("title", "").strip()
        if not title:
            return jsonify({"error": "title cannot be empty"}), 400
        update["title"] = title
    if "completed" in data:
        update["completed"] = bool(data["completed"])
    if not update:
        return jsonify({"error": "no valid fields to update"}), 400
    res = todos_collection.update_one({"_id": ObjectId(todo_id)}, {"$set": update})
    if res.matched_count == 0:
        return jsonify({"error": "todo not found"}), 404
    doc = todos_collection.find_one({"_id": ObjectId(todo_id)})
    return jsonify(serialize_todo(doc)), 200

@app.route("/api/todos/<todo_id>", methods=["DELETE"])
def delete_todo(todo_id):
    res = todos_collection.delete_one({"_id": ObjectId(todo_id)})
    if res.deleted_count == 0:
        return jsonify({"error": "todo not found"}), 404
    return jsonify({"message": "deleted"}), 200

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
