# Openlov

A modern content discovery platform — articles, tools, calculators, and insights across every topic that matters. Built with Flask (Python) and vanilla JS.

## How to Run Locally

```bash
pip install -r requirements.txt
python app.py
```

Then open [http://localhost:5000](http://localhost:5000) in your browser.

## Folder Structure

```
openlov/
├── app.py               # Flask application
├── requirements.txt     # Python dependencies
├── README.md
├── templates/           # Jinja2 HTML templates
│   ├── base.html        # Base layout (header, footer, search overlay)
│   ├── index.html       # Home page
│   ├── articles.html
│   ├── article_detail.html
│   ├── topics.html
│   ├── topic_detail.html
│   ├── collections.html
│   ├── resources.html
│   ├── resource_detail.html
│   ├── search.html
│   ├── trending.html
│   ├── calculators.html
│   ├── calculator_detail.html
│   ├── about.html
│   ├── contact.html
│   └── not_found.html
└── static/
    ├── css/
    │   └── style.css    # All styles (design system + components)
    ├── js/
    │   ├── app.js       # Theme, search overlay, nav, toast, newsletter
    │   ├── data.js      # Topics, articles, news, resources, tools data
    │   └── calculators.js  # 40+ calculator engines (runs client-side)
    ├── images/          # Place local images here
    └── data/
        └── data.json    # Saved form submissions (auto-created)
```

## API

### `POST /api/save`
Saves any JSON payload to `static/data/data.json`.

**Example request:**
```json
{ "type": "newsletter", "email": "you@example.com" }
```

**Response:**
```json
{ "status": "ok", "saved": { "type": "newsletter", "email": "you@example.com" } }
```

Used by the newsletter and contact forms automatically.

## Deploy to Render

1. Push your code to a GitHub repository
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your repository
4. Set the following:
   - **Build command:** `pip install -r requirements.txt`
   - **Start command:** `gunicorn app:app`
5. Add `gunicorn` to `requirements.txt`
6. Deploy

## Deploy to Railway

1. Push your code to GitHub
2. Go to [railway.app](https://railway.app) → **New Project → Deploy from GitHub**
3. Railway auto-detects Python/Flask
4. Add start command: `gunicorn app:app`
5. Add `gunicorn` to `requirements.txt`
6. Deploy

## Customisation

- **Add topics/articles/tools:** Edit `static/js/data.js`
- **Add calculators:** Append to the `calculators` array in `static/js/calculators.js`
- **Change branding:** Update `templates/base.html` (logo, footer text)
- **Add routes:** Add Flask routes in `app.py` + corresponding templates
