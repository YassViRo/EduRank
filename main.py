from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/simulacros')
def simulacros():
    return render_template('simulacros.html')

@app.route('/contactanos')
def contactanos():
    return render_template('contactanos.html')

@app.route('/nosotros')
def nosotros():
    return render_template('nosotros.html')

@app.route('/examenes')
def examenes():
    return render_template('examenes.html')

@app.route('/examen_detalle')
def examen_detalle():
    return render_template('examen_detalle.html')

@app.route('/maestra')
def maestra():
    return render_template('maestra.html')

@app.route('/mi_perfil')
def mi_perfil():
    return render_template('mi_perfil.html')

@app.route('/mis_examenes')
def mis_examenes():
    return render_template('mis_examenes.html')

@app.route('/precios')
def precios():
    return render_template('precios.html')

@app.route('/olvidaste_contraseña')
def olvidaste_contraseña():
    return render_template('olvidaste_contraseña.html')

@app.route('/editar_perfil')
def editar_perfil():
    return render_template('editar_perfil.html')

if __name__ == '__main__':
    app.run(debug=True)
