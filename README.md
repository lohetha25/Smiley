# Django Drawing App

A simple drawing application built with **Django, HTML Canvas, CSS, and JavaScript**.

## Features
- Draw freehand lines, straight lines, circles, and rectangles.
- Choose a drawing colour and line width.
- Eraser and Clear Canvas controls.
- Undo the most recent drawing action.
- Download the canvas as a PNG image.
- Responsive, user-friendly interface.

## Run in VS Code (Windows)

1. Extract `django_drawing_app.zip`.
2. Open the extracted `django_drawing_app` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Create a virtual environment:

   ```powershell
   python -m venv venv
   ```

5. Activate it:

   ```powershell
   .\venv\Scripts\Activate
   ```

6. Install Django:

   ```powershell
   pip install -r requirements.txt
   ```

7. Start the development server:

   ```powershell
   python manage.py runserver
   ```

8. Open http://127.0.0.1:8000/ in your browser.

## Project structure

```text
django_drawing_app/
│   manage.py
│   requirements.txt
│   README.md
│   .gitignore
│
├── drawing_site/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
│
└── drawing/
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── models.py
    ├── tests.py
    ├── urls.py
    ├── views.py
    ├── templates/
    │   └── drawing/
    │       └── index.html
    └── static/
        └── drawing/
            ├── css/
            │   └── style.css
            └── js/
                └── drawing.js
```

The `venv` folder and generated database are intentionally not included in the ZIP. Django creates the database when you run migrations.
