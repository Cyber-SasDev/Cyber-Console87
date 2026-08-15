import { supabase } from "./supabase.js";
const input = document.getElementById("command");
const output = document.getElementById("output");
const languageStatus = document.getElementById("languageStatus");

const space = document.getElementById("space");
const snow = document.getElementById("snow");


/* =========================
   CONFIG
========================= */

let language = "es";
let history = [];
let historyIndex = -1;
let currentTheme = "blue";

const API_URL = "https://cyber87-api.vercel.app";

let username = localStorage.getItem("cyber87_username");

if (!username) {
    username = "Guest";
}


const commands = [
    "help",
    "status",
    "games",
    "play",
    "creator",
    "about",
    "version",
    "system",
    "browser",
    "screen",
    "time",
    "date",
    "uptime",
    "ping",
    "language",
    "clear",
    "history",
    "theme",
    "fullscreen",
    "reload",
    "matrix"
];


/* =========================
   PRINT
========================= */

function print(text, className = "response") {

    const line = document.createElement("div");

    line.className = className;
    line.innerHTML = text;

    output.appendChild(line);

    output.scrollTop = output.scrollHeight;
}


function typeResponse(text, className = "response") {

    const line = document.createElement("div");

    line.className = className;

    output.appendChild(line);

    let index = 0;

    const timer = setInterval(() => {

        line.textContent = text.substring(0, index);

        index++;

        output.scrollTop = output.scrollHeight;

        if (index > text.length) {
            clearInterval(timer);
        }

    }, 2);
}


/* =========================
   LANGUAGE
========================= */

const lang = {

    es: {

        help: `
CYBER CONSOLE87 // COMANDOS

!help          Lista todos los comandos
!status        Estado real de la API
!games         Lista de juegos disponibles
!play list     Lista los juegos
!play g        Abre un juego

!creator       Información del creador
!about         Información de Cyber Console
!version       Versión actual
!system        Información del sistema
!browser       Información del navegador
!screen        Resolución de pantalla

!time          Hora actual
!date          Fecha actual
!uptime        Tiempo de sesión
!ping          Comprueba la conexión

!language      Cambia ES / EN
!clear         Limpia la terminal
!history       Historial
!theme         Cambia el tema
!fullscreen    Pantalla completa
!reload        Recarga la consola
!matrix        Efecto Matrix

EJEMPLOS:

!play list
!play g sector87
!play g vectaria
!language en
!theme green
`,

        language: `
IDIOMA ACTUAL: ESPAÑOL

IDIOMAS DISPONIBLES:

es → Español
en → English

USO:

!language es
!language en
`,

        about: `
CYBER CONSOLE87

ADVANCED DIGITAL TERMINAL SYSTEM

Interfaz experimental creada
con HTML, CSS y JavaScript.

SYSTEM: ONLINE
API: CONNECTED
`,

        creator: `
CYBER CONSOLE87

CREATOR: Cyber-SasDev
PROJECT: Cyber Console87

STATUS: ONLINE
`,

        version: `
CYBER CONSOLE87

VERSION: 2.0.0
BUILD: 2026
ENGINE: JavaScript
API: CYBER87 API

STATUS: STABLE
`,

        statusOffline:
            "ERROR: NO SE PUDO CONECTAR CON CYBER87 API.",

        gamesError:
            "ERROR: NO SE PUDO OBTENER LA LISTA DE JUEGOS.",

        ping: "CONEXIÓN CON CYBER87 API ESTABLE.",

        unknown:
            "Comando no encontrado. Escribe !help para ver los comandos.",

        noCommand:
            'Los comandos deben comenzar con "!". Escribe !help para comenzar.'
    },


    en: {

        help: `
CYBER CONSOLE87 // COMMANDS

!help          List all commands
!status        Real API status
!games         List available games
!play list     List games
!play g        Open a game

!creator       Creator information
!about         Cyber Console information
!version       Current version
!system        System information
!browser       Browser information
!screen        Screen resolution

!time          Current time
!date          Current date
!uptime        Session uptime
!ping          Test connection

!language      Change ES / EN
!clear         Clear terminal
!history       Command history
!theme         Change theme
!fullscreen    Fullscreen
!reload        Reload console
!matrix        Matrix effect

EXAMPLES:

!play list
!play g sector87
!play g vectaria
!language es
!theme green
`,

        language: `
CURRENT LANGUAGE: ENGLISH

AVAILABLE LANGUAGES:

es → Español
en → English

USAGE:

!language es
!language en
`,

        about: `
CYBER CONSOLE87

ADVANCED DIGITAL TERMINAL SYSTEM

Experimental interface created
with HTML, CSS and JavaScript.

SYSTEM: ONLINE
API: CONNECTED
`,

        creator: `
CYBER CONSOLE87

CREATOR: Cyber-SasDev
PROJECT: Cyber Console87

STATUS: ONLINE
`,

        version: `
CYBER CONSOLE87

VERSION: 2.0.0
BUILD: 2026
ENGINE: JavaScript
API: CYBER87 API

STATUS: STABLE
`,

        statusOffline:
            "ERROR: COULD NOT CONNECT TO CYBER87 API.",

        gamesError:
            "ERROR: COULD NOT GET GAME LIST.",

        ping: "CONNECTION TO CYBER87 API STABLE.",

        unknown:
            'Command not found. Type !help to see available commands.',

        noCommand:
            'Commands must begin with "!". Type !help to begin.'
    }

};


function T(key) {

    return lang[language][key] || "";

}


/* =========================
   EXECUTE
========================= */

async function logCommand(command) {

    try {

        await fetch(`${API_URL}/api/logs`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                username: username,

                source: "WEB",

                command: command

            })

        });

    } catch (error) {

        console.log(
            "CYBER87 LOG ERROR:",
            error
        );

    }

}

function execute(rawCommand) {

    const command = rawCommand.trim();

    if (!command) return;

logCommand(command);


    history.push(command);

    historyIndex = history.length;


    print(`
<span class="prompt">
user@cyber87:~$
</span>
<span class="command">${escapeHTML(command)}</span>
`, "system");


    /*
        TODOS LOS COMANDOS
        REQUIEREN !
    */

    if (!command.startsWith("!")) {

        typeResponse(
            T("noCommand"),
            "warning"
        );

        return;
    }


    const cleanCommand =
        command.substring(1).trim();


    if (!cleanCommand) {

        typeResponse(
            T("noCommand"),
            "warning"
        );

        return;
    }


    const parts =
        cleanCommand.split(/\s+/);

    const cmd =
        parts[0].toLowerCase();

    const args =
        parts.slice(1);


    /* =========================
       HELP
    ========================= */

    if (cmd === "help") {

        typeResponse(T("help"));

        return;
    }


    /* =========================
       CLEAR
    ========================= */

    if (cmd === "clear") {

        output.innerHTML = "";

        return;
    }


    /* =========================
       LANGUAGE
    ========================= */

    if (cmd === "language") {

        const newLanguage =
            args[0]?.toLowerCase();


        if (!newLanguage) {

            typeResponse(
                T("language")
            );

            return;
        }


        if (
            newLanguage === "es" ||
            newLanguage === "spanish" ||
            newLanguage === "español"
        ) {

            language = "es";

            languageStatus.textContent =
                "LANG: ES";

            typeResponse(
                "IDIOMA CAMBIADO A ESPAÑOL.",
                "success"
            );

            return;
        }


        if (
            newLanguage === "en" ||
            newLanguage === "english"
        ) {

            language = "en";

            languageStatus.textContent =
                "LANG: EN";

            typeResponse(
                "LANGUAGE CHANGED TO ENGLISH.",
                "success"
            );

            return;
        }


        typeResponse(
            language === "es"
                ? "Idioma no disponible."
                : "Language unavailable.",
            "error"
        );

        return;
    }


    /* =========================
       STATUS
    ========================= */

    if (cmd === "status") {

        typeResponse(
            language === "es"
                ? "CONSULTANDO CYBER87 API..."
                : "QUERYING CYBER87 API...",
            "system"
        );


        fetch(`${API_URL}/api/status`)

            .then(response => {

                if (!response.ok) {
                    throw new Error("API ERROR");
                }

                return response.json();

            })

            .then(data => {

                const text = `

CYBER87 SYSTEM STATUS

WEB .......... ${data.web}
BOT .......... ${data.bot}
CONSOLE ...... ${data.console}
GAMES ........ ${data.games}

`;

                typeResponse(
                    text,
                    "success"
                );

            })

            .catch(() => {

                typeResponse(
                    T("statusOffline"),
                    "error"
                );

            });

        return;
    }


    /* =========================
       GAMES
    ========================= */

    if (cmd === "games") {

        typeResponse(
            language === "es"
                ? "CONSULTANDO LISTA DE JUEGOS..."
                : "QUERYING GAME LIST...",
            "system"
        );


        fetch(`${API_URL}/api/games`)

            .then(response => {

                if (!response.ok) {
                    throw new Error("API ERROR");
                }

                return response.json();

            })

            .then(data => {

                let text =
                    `\nCYBER87 GAMES\n\n`;


                data.games.forEach(
                    (game, index) => {

                        text += `
${String(index + 1).padStart(2, "0")} │ ${game.name}
   │ STATUS: ${game.status}
   │ ${game.url}

`;

                    }
                );


                typeResponse(
                    text,
                    "success"
                );

            })

            .catch(() => {

                typeResponse(
                    T("gamesError"),
                    "error"
                );

            });

        return;
    }


    /* =========================
       PLAY
    ========================= */

    if (cmd === "play") {

        const action =
            args[0]?.toLowerCase();


        if (action === "list") {

            fetch(`${API_URL}/api/games`)

                .then(response =>
                    response.json()
                )

                .then(data => {

                    let text =
                        "\nCYBER87 GAME LAUNCHER\n\n";


                    data.games.forEach(
                        (game, index) => {

                            text +=
`
${String(index + 1).padStart(2, "0")} │ ${game.name}
   │ STATUS: ${game.status}

`;

                        }
                    );


                    text +=
                        language === "es"
                            ? "\nUSO:\n!play g sector87\n!play g vectaria"
                            : "\nUSAGE:\n!play g sector87\n!play g vectaria";


                    typeResponse(
                        text,
                        "success"
                    );

                })

                .catch(() => {

                    typeResponse(
                        T("gamesError"),
                        "error"
                    );

                });

            return;
        }


        if (
            action === "g" ||
            action === "game"
        ) {

            const gameName =
                args[1]?.toLowerCase();


            if (
                gameName === "sector87" ||
                gameName === "sector"
            ) {

                typeResponse(
                    language === "es"
                        ? "ABRIENDO SECTOR 87..."
                        : "OPENING SECTOR 87...",
                    "success"
                );


                setTimeout(() => {

                    window.open(
                        "https://sector87.vercel.app/",
                        "_blank"
                    );

                }, 300);

                return;
            }


            if (
                gameName === "vectaria" ||
                gameName === "vectaria.io"
            ) {

                typeResponse(
                    language === "es"
                        ? "ABRIENDO VECTARIA.IO..."
                        : "OPENING VECTARIA.IO...",
                    "success"
                );


                setTimeout(() => {

                    window.open(
                        "https://vectaria.io/home",
                        "_blank"
                    );

                }, 300);

                return;
            }


            typeResponse(
                language === "es"
                    ? "JUEGO NO ENCONTRADO. USA !play list"
                    : "GAME NOT FOUND. USE !play list",
                "error"
            );

            return;
        }


        typeResponse(
            language === "es"
                ? "USO: !play list | !play g sector87 | !play g vectaria"
                : "USAGE: !play list | !play g sector87 | !play g vectaria",
            "warning"
        );

        return;
    }


    /* =========================
       CREATOR
    ========================= */

    if (cmd === "creator") {

        typeResponse(
            T("creator")
        );

        return;
    }


    /* =========================
       ABOUT
    ========================= */

    if (cmd === "about") {

        typeResponse(
            T("about")
        );

        return;
    }


    /* =========================
       VERSION
    ========================= */

    if (cmd === "version") {

        typeResponse(
            T("version")
        );

        return;
    }


    /* =========================
       SYSTEM
    ========================= */

    if (cmd === "system") {

        typeResponse(`

SYSTEM INFORMATION

PLATFORM:
${navigator.platform}

LANGUAGE:
${navigator.language}

CORES:
${navigator.hardwareConcurrency || "UNKNOWN"}

MEMORY:
${navigator.deviceMemory || "UNKNOWN"} GB

ONLINE:
YES

`);

        return;
    }


    /* =========================
       BROWSER
    ========================= */

    if (cmd === "browser") {

        typeResponse(`

BROWSER

${navigator.userAgent}

`);

        return;
    }


    /* =========================
       SCREEN
    ========================= */

    if (cmd === "screen") {

        typeResponse(`

SCREEN

WIDTH ........ ${screen.width}
HEIGHT ....... ${screen.height}

WINDOW

WIDTH ........ ${window.innerWidth}
HEIGHT ....... ${window.innerHeight}

`);

        return;
    }


    /* =========================
       TIME
    ========================= */

    if (cmd === "time") {

        typeResponse(
            new Date().toLocaleTimeString()
        );

        return;
    }


    /* =========================
       DATE
    ========================= */

    if (cmd === "date") {

        typeResponse(
            new Date().toLocaleDateString()
        );

        return;
    }


    /* =========================
       UPTIME
    ========================= */

    if (cmd === "uptime") {

        const seconds =
            Math.floor(
                performance.now() / 1000
            );


        typeResponse(`

UPTIME

${seconds} seconds

STATUS: RUNNING

`);

        return;
    }


    /* =========================
       PING
    ========================= */

    if (cmd === "ping") {

        const start =
            performance.now();


        fetch(`${API_URL}/api/status`)

            .then(response => {

                if (!response.ok) {
                    throw new Error();
                }

                const latency =
                    Math.round(
                        performance.now() - start
                    );


                typeResponse(`

PING CYBER87 API

REPLY FROM SERVER
TIME = ${latency}ms

CONNECTION: STABLE

`, "success");

            })

            .catch(() => {

                typeResponse(
                    language === "es"
                        ? "PING FAILED"
                        : "PING FAILED",
                    "error"
                );

            });

        return;
    }


    /* =========================
       HISTORY
    ========================= */

    if (cmd === "history") {

        if (!history.length) {

            typeResponse(
                language === "es"
                    ? "HISTORIAL VACÍO."
                    : "HISTORY EMPTY."
            );

            return;
        }


        typeResponse(

            history
                .map(
                    (item, index) =>
                        `${index + 1}  ${item}`
                )
                .join("\n")

        );

        return;
    }


    /* =========================
       THEME
    ========================= */

    if (cmd === "theme") {

        const theme =
            args[0]?.toLowerCase();


        if (!theme) {

            typeResponse(`

AVAILABLE THEMES

blue
green
red
purple

USAGE:

!theme blue

`);

            return;
        }


        setTheme(theme);

        return;
    }


    /* =========================
       FULLSCREEN
    ========================= */

    if (cmd === "fullscreen") {

        if (!document.fullscreenElement) {

            document.documentElement
                .requestFullscreen()
                .catch(() => {});

        } else {

            document.exitFullscreen();

        }

        return;
    }


    /* =========================
       RELOAD
    ========================= */

    if (cmd === "reload") {

        typeResponse(
            language === "es"
                ? "RECARGANDO SISTEMA..."
                : "RELOADING SYSTEM...",
            "warning"
        );


        setTimeout(
            () => location.reload(),
            800
        );

        return;
    }


    /* =========================
       MATRIX
    ========================= */

    if (cmd === "matrix") {

        startMatrix();

        return;
    }


    /* =========================
       UNKNOWN
    ========================= */

    typeResponse(
        T("unknown"),
        "error"
    );
}


/* =========================
   THEME
========================= */

function setTheme(theme) {

    const root =
        document.documentElement;


    const themes = {

        blue: "#72baff",

        green: "#6dffb0",

        red: "#ff7070",

        purple: "#c28cff"

    };


    if (!themes[theme]) {

        typeResponse(
            language === "es"
                ? "TEMA NO ENCONTRADO."
                : "THEME NOT FOUND.",
            "error"
        );

        return;
    }


    root.style.setProperty(
        "--accent",
        themes[theme]
    );


    currentTheme = theme;


    typeResponse(
        language === "es"
            ? `TEMA CAMBIADO A ${theme.toUpperCase()}`
            : `THEME CHANGED TO ${theme.toUpperCase()}`,
        "success"
    );
}


/* =========================
   ENTER
========================= */

input.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            execute(input.value);

            input.value = "";

        }

    }
);


/* =========================
   HISTORY KEYS
========================= */

input.addEventListener(
    "keydown",
    event => {

        if (event.key === "ArrowUp") {

            event.preventDefault();

            if (!history.length) return;


            historyIndex =
                Math.max(
                    0,
                    historyIndex - 1
                );


            input.value =
                history[historyIndex];

        }


        if (event.key === "ArrowDown") {

            event.preventDefault();


            historyIndex =
                Math.min(
                    history.length,
                    historyIndex + 1
                );


            input.value =
                history[historyIndex] || "";

        }

    }
);


/* =========================
   TAB AUTOCOMPLETE
========================= */

input.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Tab") return;

        event.preventDefault();


        const value =
            input.value
                .toLowerCase()
                .replace(/^!/, "");


        const match =
            commands.find(
                command =>
                    command.startsWith(value)
            );


        if (match) {

            input.value =
                "!" + match;

        }

    }
);


/* =========================
   MATRIX
========================= */

function startMatrix() {

    const chars =
        "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    const old =
        document.getElementById("matrix");


    if (old) old.remove();


    const canvas =
        document.createElement("canvas");


    canvas.id = "matrix";


    canvas.style.position =
        "fixed";

    canvas.style.inset =
        "0";

    canvas.style.zIndex =
        "50";

    canvas.style.background =
        "#000";


    document.body.appendChild(
        canvas
    );


    const ctx =
        canvas.getContext("2d");


    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;


    const columns =
        Math.floor(
            canvas.width / 16
        );


    const drops =
        Array(columns).fill(1);


    function draw() {

        ctx.fillStyle =
            "rgba(0,0,0,.08)";


        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        ctx.fillStyle =
            "#00ff66";


        ctx.font =
            "16px monospace";


        for (
            let i = 0;
            i < drops.length;
            i++
        ) {

            const char =
                chars[
                    Math.floor(
                        Math.random() *
                        chars.length
                    )
                ];


            ctx.fillText(
                char,
                i * 16,
                drops[i] * 16
            );


            if (
                drops[i] * 16 >
                    canvas.height &&
                Math.random() > .975
            ) {

                drops[i] = 0;

            }


            drops[i]++;

        }

    }


    const matrixTimer =
        setInterval(
            draw,
            50
        );


    setTimeout(() => {

        clearInterval(
            matrixTimer
        );

        canvas.remove();

    }, 7000);

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHTML(text) {

    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


/* =========================
   SPACE
========================= */

const spaceCtx =
    space.getContext("2d");


let stars = [];


function resizeSpace() {

    space.width =
        window.innerWidth;

    space.height =
        window.innerHeight;
}


function createStars() {

    stars = [];


    for (
        let i = 0;
        i < 250;
        i++
    ) {

        stars.push({

            x:
                Math.random() *
                space.width,

            y:
                Math.random() *
                space.height,

            size:
                Math.random() * 2,

            speed:
                Math.random() * .5 + .1,

            opacity:
                Math.random()

        });

    }

}


function animateStars() {

    spaceCtx.clearRect(
        0,
        0,
        space.width,
        space.height
    );


    for (const star of stars) {

        star.y += star.speed;


        if (
            star.y >
            space.height
        ) {

            star.y = 0;

        }


        spaceCtx.globalAlpha =
            star.opacity;


        spaceCtx.fillStyle =
            "#ffffff";


        spaceCtx.fillRect(
            star.x,
            star.y,
            star.size,
            star.size
        );

    }


    requestAnimationFrame(
        animateStars
    );

}


resizeSpace();
createStars();
animateStars();


/* =========================
   SNOW
========================= */

const snowCtx =
    snow.getContext("2d");


let snowflakes = [];


function createSnow() {

    snowflakes = [];


    for (
        let i = 0;
        i < 160;
        i++
    ) {

        snowflakes.push({

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            radius:
                Math.random() * 3 + 1,

            speed:
                Math.random() * 2 + 1,

            wind:
                Math.random() * .8 - .4

        });

    }

}


function animateSnow() {

    snowCtx.clearRect(
        0,
        0,
        snow.width,
        snow.height
    );


    for (
        const flake of snowflakes
    ) {

        flake.y +=
            flake.speed;

        flake.x +=
            flake.wind;


        if (
            flake.y >
            window.innerHeight
        ) {

            flake.y = -10;

            flake.x =
                Math.random() *
                window.innerWidth;

        }


        snowCtx.beginPath();


        snowCtx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );


        snowCtx.fillStyle =
            "rgba(255,255,255,.8)";


        snowCtx.fill();

    }


    requestAnimationFrame(
        animateSnow
    );

}


createSnow();
animateSnow();


/* =========================
   RESIZE
========================= */

window.addEventListener(
    "resize",
    () => {

        resizeSpace();

        createStars();


        snow.width =
            window.innerWidth;

        snow.height =
            window.innerHeight;


        createSnow();

    }
);


/* =========================
   START
========================= */

print(`
╔════════════════════════════════════════════╗
║          CYBER CONSOLE87                  ║
║                                            ║
║          SYSTEM INITIALIZED               ║
║          CORE ........ ONLINE             ║
║          NETWORK ..... ONLINE             ║
║          SECURITY .... ACTIVE             ║
║                                            ║
║          Type "!help" to begin.           ║
╚════════════════════════════════════════════╝
`, "success");


input.focus();
/* =========================
   LAUNCH CONSOLE
========================= */

const launchConsole =
    document.getElementById("launchConsole");

const home =
    document.getElementById("home");

const terminalApp =
    document.getElementById("terminalApp");


if (launchConsole) {

    launchConsole.addEventListener("click", () => {

        home.classList.add("hidden");

        terminalApp.classList.remove("hidden");

        setTimeout(() => {
            input.focus();
        }, 100);

    });

}

/* =========================
   CYBER87 AUTH SYSTEM
========================= */

const authScreen =
    document.getElementById("authScreen");

const home =
    document.getElementById("home");

const terminalApp =
    document.getElementById("terminalApp");

const authEmail =
    document.getElementById("authEmail");

const authPassword =
    document.getElementById("authPassword");

const authUsername =
    document.getElementById("authUsername");

const loginButton =
    document.getElementById("loginButton");

const registerButton =
    document.getElementById("registerButton");

const authMessage =
    document.getElementById("authMessage");

const terminalUsername =
    document.getElementById("terminalUsername");


/* =========================
   AUTH MESSAGE
========================= */

function authPrint(message, type = "response") {

    if (!authMessage) return;

    authMessage.textContent = message;

    authMessage.className =
        `auth-message ${type}`;

}


/* =========================
   REGISTER
========================= */

async function registerUser() {

    const email =
        authEmail.value.trim();

    const password =
        authPassword.value;

    const username =
        authUsername.value.trim();


    if (!email || !password || !username) {

        authPrint(
            "ERROR: COMPLETA EMAIL, PASSWORD Y USERNAME.",
            "error"
        );

        return;
    }


    if (username.length < 3) {

        authPrint(
            "ERROR: EL USERNAME DEBE TENER AL MENOS 3 CARACTERES.",
            "error"
        );

        return;
    }


    authPrint(
        "CREANDO CUENTA...",
        "system"
    );


    try {

        const {
            data,
            error
        } = await supabase.auth.signUp({

            email,
            password,

            options: {

                data: {

                    username

                }

            }

        });


        if (error) {
            throw error;
        }


        if (!data.user) {

            throw new Error(
                "NO SE PUDO CREAR EL USUARIO."
            );

        }


        /* =========================
           CREATE PROFILE
        ========================= */

        const {
            error: profileError
        } = await supabase
            .from("profiles")
            .insert({

                id: data.user.id,

                username,

                display_name: username

            });


        if (profileError) {

            console.error(
                "PROFILE ERROR:",
                profileError
            );

        }


        authPrint(
            "CUENTA CREADA CORRECTAMENTE. REVISA TU EMAIL SI SE REQUIERE CONFIRMACIÓN.",
            "success"
        );


        authPassword.value = "";


    } catch (error) {

        console.error(
            "REGISTER ERROR:",
            error
        );


        authPrint(
            `ERROR: ${error.message}`,
            "error"
        );

    }

}


/* =========================
   LOGIN
========================= */

async function loginUser() {

    const email =
        authEmail.value.trim();

    const password =
        authPassword.value;


    if (!email || !password) {

        authPrint(
            "ERROR: INTRODUCE EMAIL Y PASSWORD.",
            "error"
        );

        return;
    }


    authPrint(
        "AUTENTICANDO...",
        "system"
    );


    try {

        const {
            data,
            error
        } = await supabase.auth.signInWithPassword({

            email,

            password

        });


        if (error) {
            throw error;
        }


        await loadUserProfile(
            data.user
        );


    } catch (error) {

        console.error(
            "LOGIN ERROR:",
            error
        );


        authPrint(
            `LOGIN ERROR: ${error.message}`,
            "error"
        );

    }

}


/* =========================
   LOAD PROFILE
========================= */

async function loadUserProfile(user) {

    try {

        const {
            data: profile,
            error
        } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();


        if (error) {
            throw error;
        }


        const username =
            profile?.username ||
            user.user_metadata?.username ||
            "Guest";


        localStorage.setItem(
            "cyber87_username",
            username
        );


        if (terminalUsername) {

            terminalUsername.textContent =
                username;

        }


        authScreen.classList.add(
            "hidden"
        );

        home.classList.remove(
            "hidden"
        );


        authPrint("");


        console.log(
            `CYBER87 USER ONLINE: ${username}`
        );


    } catch (error) {

        console.error(
            "PROFILE LOAD ERROR:",
            error
        );


        authPrint(
            "LOGIN CORRECTO, PERO NO SE PUDO CARGAR EL PERFIL.",
            "warning"
        );

    }

}


/* =========================
   CHECK SESSION
========================= */

async function checkAuth() {

    try {

        const {
            data
        } = await supabase.auth.getSession();


        if (data.session?.user) {

            await loadUserProfile(
                data.session.user
            );

        } else {

            authScreen.classList.remove(
                "hidden"
            );

            home.classList.add(
                "hidden"
            );

            terminalApp.classList.add(
                "hidden"
            );

        }

    } catch (error) {

        console.error(
            "AUTH SESSION ERROR:",
            error
        );

    }

}


/* =========================
   AUTH EVENTS
========================= */

if (loginButton) {

    loginButton.addEventListener(
        "click",
        loginUser
    );

}


if (registerButton) {

    registerButton.addEventListener(
        "click",
        registerUser
    );

}


/* =========================
   PASSWORD ENTER
========================= */

if (authPassword) {

    authPassword.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                loginUser();

            }

        }
    );

}


/* =========================
   AUTH STATE
========================= */

supabase.auth.onAuthStateChange(
    async (event, session) => {

        console.log(
            "AUTH EVENT:",
            event
        );


        if (
            session?.user &&
            event === "SIGNED_IN"
        ) {

            await loadUserProfile(
                session.user
            );

        }

    }
);


/* =========================
   START AUTH
========================= */

checkAuth();

