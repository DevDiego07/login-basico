let usuarios = [
    {username: "Diego", password: "4321", activo: true, intentos: 0 },
    {username: "Admin", password: "Admin", activo: true, intentos: 0 },
];

function mostrarMensaje(texto, color, id){
    let mensaje = document.getElementById(id);
    mensaje.textContent = texto;
    mensaje.style.color = color;
};

function obtenerTodosLosUsuarios() {
    let guardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    return [...usuarios, ...guardados];
}

function buscarUsuario(username){
    return obtenerTodosLosUsuarios().find(user => user.username === username) || null;
};

function registrarUsuario(username, password, id){
    let leerUsuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        if(buscarUsuario(username)){
            return mostrarMensaje("Usuario ya Existe","red",id)
        };
    leerUsuarios.push({username: username, password: password, activo: true, intentos: 0})
    localStorage.setItem("usuarios", JSON.stringify(leerUsuarios))
};

function validarEntrada(username, password, id){
    if(username === "" || password === ""){
        mostrarMensaje("Todos los campos deben ser obligatorios","red",id);
        return false;
    }

if(username.length < 3){
    mostrarMensaje("El usuario debe tener almenos 3 caracteres", "red",id);
    return false;
}

if(password.length < 4){
    mostrarMensaje("El usuario debe tener almenos 4 caracteres", "red",id);
    return false;
}

return true
};

function login(){
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if(!validarEntrada(username, password, "mensaje")) return;

    let usuario = buscarUsuario(username);

    if(!usuario){
        mostrarMensaje("Usuario no encontrado", "red","mensaje");
        return;
    };

    if(!usuario.activo){
        mostrarMensaje("Usuario bloqueado", "red", "mensaje");
        return;
    };

    if(usuario.password !== password){
        usuario.intentos++

        if(usuario.intentos >= 3){
            usuario.activo = false;
            mostrarMensaje("Usuario bloqueado por 3 intentos fallidos", "red","mensaje")
        }else{
            mostrarMensaje(`Contraseña incorrecta. intentos: ${usuario.intentos}`,"red","mensaje");
        }
        return;
    };

    usuario.intentos = 0;
    mostrarMensaje(`Bienvenido ${usuario.username}`, "green","mensaje");
};

function handleRegistro(){
    let nombre = document.getElementById("name").value.trim();
    let regUsername = document.getElementById("reg-username").value.trim();
    let regPassword = document.getElementById("reg-password").value.trim();
    let confPassword = document.getElementById("conf-password").value.trim();
   
    if(regPassword !== confPassword){
        return mostrarMensaje("Las contraseñas no coinciden", "red","mensaje-registro");
    };

    if(!validarEntrada(regUsername, regPassword,"mensaje-registro")) return;

    registrarUsuario(regUsername, regPassword, "mensaje-registro")

    return mostrarMensaje("Usuario registrado correctamente", "green","mensaje-registro")
};

