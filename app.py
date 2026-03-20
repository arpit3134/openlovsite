import json
import os
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)
app.config["DEBUG"] = True

DATA_FILE = os.path.join(os.path.dirname(__file__), "static", "data", "data.json")


def read_data():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r") as f:
        return json.load(f)


def write_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/discover")
def discover():
    return render_template("index.html")


@app.route("/articles")
def articles():
    return render_template("articles.html")


@app.route("/articles/<slug>")
def article_detail(slug):
    return render_template("article_detail.html", slug=slug)


@app.route("/topics")
def topics():
    return render_template("topics.html")


@app.route("/topics/<slug>")
def topic_detail(slug):
    return render_template("topic_detail.html", slug=slug)


@app.route("/collections")
def collections():
    return render_template("collections.html")


@app.route("/resources")
def resources():
    return render_template("resources.html")


@app.route("/resources/<slug>")
def resource_detail(slug):
    return render_template("resource_detail.html", slug=slug)


@app.route("/search")
def search():
    return render_template("search.html")


@app.route("/trending")
def trending():
    return render_template("trending.html")


@app.route("/calculators")
def calculators():
    return render_template("calculators.html")


@app.route("/calculators/<slug>")
def calculator_detail(slug):
    return render_template("calculator_detail.html", slug=slug)


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/api/save", methods=["POST"])
def api_save():
    payload = request.get_json(silent=True)
    if payload is None:
        return jsonify({"error": "Invalid JSON"}), 400
    data = read_data()
    data.append(payload)
    write_data(data)
    return jsonify({"status": "ok", "saved": payload}), 201


if __name__ == "__main__":
    os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
    if not os.path.exists(DATA_FILE):
        write_data([])
    app.run(debug=True)


@app.errorhandler(404)
def not_found(e):
    return render_template("not_found.html"), 404
