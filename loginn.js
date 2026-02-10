let usuario = [
    {username: "Diego", password: "4321", activo: true, intentos: 0 },
    {username: "Admin", password: "Admin", activo: true, intentos: 0 },
];

function mostrarMensaje(texto, color){
    let mensaje = document.getElementById("mensaje");
    mensaje.textContent = texto;
    mensaje.style.color = color;
};

function buscarUsuario(username){
    return usuario.find(user => user.username === username) || null;
};

function validarEntrada(username, password){
    if(username === "" || password === ""){
        mostrarMensaje("Todos los campos deben ser obligatorios", "red");
        return false;
    }

if(username.length < 3){
    mostrarMensaje("El usuario debe tener almenos 3 caracteres", "red");
    return false;
}

if(password.length < 4){
    mostrarMensaje("El usuario debe tener almenos 4 caracteres", "red");
    return false;
}

return true
};

function login(){
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if(!validarEntrada(username, password)) return;

    let usuario = buscarUsuario(username);

    if(!usuario){
        mostrarMensaje("Usuario no encontrado", "red");
        return;
    }

    if(!usuario.activo){
        mostrarMensaje("Usuario bloqueado", "red");
        return;
    }

    if(usuario.password !== password){
        usuario.intentos++

        if(usuario.intentos >= 3){
            usuario.activo = false;
            mostrarMensaje("Usuario bloqueado por 3 intentos fallidos", "red")
        }else{
            mostrarMensaje(`Contraseña incorrecta. intentos: ${usuario.intentos}`,"red");
        }
        return;
    }

    usuario.intentos = 0;
    mostrarMensaje(`Bienvenido ${usuario.username}`, "green");
}


