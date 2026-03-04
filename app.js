let datosUsuario = JSON.parse(localStorage.getItem('perfil')) || null;
let historial = JSON.parse(localStorage.getItem('historial')) || [];

window.onload = () => {
    if (datosUsuario) {
        mostrarDashboard();
    }
};

function guardarPerfil() {
    const perfil = {
        edad: document.getElementById('edad').value,
        peso: document.getElementById('peso').value,
        altura: document.getElementById('altura').value,
        genero: document.getElementById('genero').value
    };
    
    localStorage.setItem('perfil', JSON.stringify(perfil));
    datosUsuario = perfil;
    mostrarDashboard();
}

function calcularTMB() {
    let tmb = 0;
    const { peso, altura, edad, genero } = datosUsuario;
    if (genero === 'hombre') {
        tmb = 88.36 + (13.4 * peso) + (4.8 * altura) - (5.7 * edad);
    } else {
        tmb = 447.6 + (9.2 * peso) + (3.1 * altura) - (4.3 * edad);
    }
    document.getElementById('tmb-val').innerText = Math.round(tmb);
}

function registrarLevantamiento() {
    const nombre = document.getElementById('ejercicio').value;
    const peso = parseFloat(document.getElementById('peso-lev').value);
    
    const registro = { nombre, peso, fecha: new Date().toLocaleDateString() };
    historial.push(registro);
    localStorage.setItem('historial', JSON.stringify(historial));
    
    verificarLogros(peso);
    actualizarGrafica();
}

function verificarLogros(peso) {
    if (historial.length >= 1) {
        document.getElementById('badge-1').classList.add('unlocked');
    }
    if (peso >= 100) {
        document.getElementById('badge-2').classList.add('unlocked');
        alert("¡BRUTAL! Has desbloqueado el Club de los 100kg 🦍");
    }
}

function mostrarDashboard() {
    document.getElementById('onboarding').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    calcularTMB();
}