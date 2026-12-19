"""
app.py — серверная часть сайта NAMASTE.

Здесь описан небольшой сайт на Flask.
Flask — это библиотека для Python, которая помогает отдавать
браузеру HTML-страницы по разным адресам.
"""

from flask import Flask, render_template

# Создаём приложение.
# Flask сам найдёт папки templates (HTML-шаблоны) и static (CSS, JS, картинки)
# рядом с этим файлом.
app = Flask(__name__)


# ---------------------------------------------------------------------------
# Маршруты страниц.
#
# @app.route('/адрес') — это «правило»: когда пользователь открывает
# указанный адрес, Flask вызывает функцию под ним.
# Каждая функция возвращает HTML-шаблон из папки templates.
# ---------------------------------------------------------------------------

# Главная страница: http://127.0.0.1:5001/
@app.route("/")
def index():
    return render_template("index.html")


# Страница теории: http://127.0.0.1:5001/theory
@app.route("/theory")
def theory():
    return render_template("theory.html")


# Страница практики: http://127.0.0.1:5001/practice
@app.route("/practice")
def practice():
    return render_template("practice.html")


# Страница поиска студий: http://127.0.0.1:5001/studios
@app.route("/studios")
def studios():
    return render_template("studios.html")


# Страница дыхательной практики: http://127.0.0.1:5001/breathing
@app.route("/breathing")
def breathing():
    return render_template("breathing.html")


# Страница mindset: http://127.0.0.1:5001/mindset
@app.route("/mindset")
def mindset():
    return render_template("mindset.html")


# ---------------------------------------------------------------------------
# Запуск сервера.
#
# Этот блок сработает только при запуске файла командой:
#     python app.py
# Если файл просто импортировать из другого места, сервер не запустится.
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    # Запуск сайта для проверки на своём компьютере.
    # На Render этот блок не выполняется: там сайт запускает gunicorn.
    # debug=True — режим разработки: сервер сам перезапускается после
    # сохранения файлов, поэтому обновление страницы показывает новый код.
    # host="0.0.0.0" — сайт доступен и с других устройств в той же сети.
    app.run(debug=True, host="0.0.0.0", port=5001)
