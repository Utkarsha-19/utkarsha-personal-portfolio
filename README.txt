UTKARSHA'S FLASK PORTFOLIO
==========================

FOLDER STRUCTURE
----------------
utkarsha_portfolio/
|-- app.py
|-- requirements.txt
|-- portfolio.db             (created automatically when the app runs)
|-- templates/
|   |-- base.html
|   |-- home.html
|   |-- about.html
|   |-- contact.html
|-- static/
    |-- css/style.css
    |-- js/script.js

HOW TO RUN IN VS CODE
---------------------
1. Extract this ZIP file.
2. Open the extracted "utkarsha_portfolio" folder in VS Code.
3. Open Terminal > New Terminal.
4. (Optional but recommended) Create a virtual environment:
      py -m venv venv
      venv\Scripts\activate
5. Install Flask:
      py -m pip install -r requirements.txt
6. Run the project:
      py app.py
7. Open this address in your browser:
      http://127.0.0.1:5000

HOW THE PAGES WORK
------------------
Home:    http://127.0.0.1:5000/
About:   http://127.0.0.1:5000/about
Contact: http://127.0.0.1:5000/contact

Flask routes in app.py decide which template to display.
All pages extend base.html, so the navbar, footer and theme stay consistent.
The contact form sends a POST request to Flask. Flask saves the message in
portfolio.db using SQLite.

HOW TO CHECK SAVED CONTACT MESSAGES
-----------------------------------
Install a SQLite viewer extension in VS Code, open portfolio.db, and view
the "messages" table. You can also inspect it using a SQLite database tool.


NOTE
----
This is a beginner-friendly local demo. SQLite stores contact form entries
on the computer/server running Flask. It does not automatically email you.
