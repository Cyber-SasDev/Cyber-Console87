const input = document.getElementById("command");
const output = document.getElementById("output");
const languageStatus = document.getElementById("languageStatus");

const space = document.getElementById("space");
const snow = document.getElementById("snow");

const home = document.getElementById("home");
const launchConsole = document.getElementById("launchConsole");
const terminalApp = document.getElementById("terminalApp");


/* =====================================================
   CONFIG
===================================================== */

let language = "es";

let history = [];
let historyIndex = -1;

let currentTheme = "blue";


/* =====================================================
   COMMAND DATABASE
===================================================== */

const commandInfo = {

    help: {
        es: "Muestra la lista de comandos disponibles y explica su función.",
        en: "Shows the available commands and explains what they do."
    },

    clear: {
        es: "Limpia completamente la pantalla de la terminal.",
        en: "Clears the terminal screen."
    },

    about: {
        es: "Muestra información sobre CYBER CONSOLE87.",
        en: "Shows information about CYBER CONSOLE87."
    },

    status: {
        es: "Muestra el estado actual de los sistemas de la consola.",
        en: "Shows the current status of the console systems."
    },

    language: {
        es: "Cambia el idioma de la terminal.",
        en: "Changes the terminal language."
    },

    version: {
        es: "Muestra la versión actual de CYBER CONSOLE87.",
        en: "Shows the current CYBER CONSOLE87 version."
    },

    whoami: {
        es: "Muestra información sobre el usuario actual.",
        en: "Shows information about the current user."
    },

    neofetch: {
        es: "Muestra información visual del sistema.",
        en: "Displays system information."
    },

    system: {
        es: "Muestra información del dispositivo y navegador.",
        en: "Shows device and browser information."
    },

    ping: {
        es: "Realiza una prueba simulada de conexión.",
        en: "Performs a simulated connection test."
    },

    uptime: {
        es: "Muestra cuánto tiempo lleva activa la consola.",
        en: "Shows how long the console has been running."
    },

    weather: {
        es: "Muestra información climática simulada.",
        en: "Shows simulated weather information."
    },

    snow: {
        es: "Muestra información del sistema de nieve.",
        en: "Shows snow system information."
    },

    stars: {
        es: "Muestra información del sistema espacial.",
        en: "Shows space system information."
    },

    random: {
        es: "Genera un número aleatorio.",
        en: "Generates a random number."
    },

    calc: {
        es: "Realiza cálculos matemáticos. Ejemplo: !calc 5 + 5",
        en: "Performs mathematical calculations. Example: !calc 5 + 5"
    },

    echo: {
        es: "Repite el texto que escribas.",
        en: "Repeats the text you enter."
    },

    hello: {
        es: "Muestra un saludo del sistema.",
        en: "Displays a system greeting."
    },

    date: {
        es: "Muestra la fecha actual.",
        en: "Displays the current date."
    },

    time: {
        es: "Muestra la hora actual.",
        en: "Displays the current time."
    },

    theme: {
        es: "Cambia el tema visual de la terminal.",
        en: "Changes the terminal visual theme."
    },

    color: {
        es: "Cambia el color principal de la interfaz.",
        en: "Changes the main interface color."
    },

    fullscreen: {
        es: "Activa o desactiva el modo pantalla completa.",
        en: "Toggles fullscreen mode."
    },

    info: {
        es: "Muestra información general de la consola.",
        en: "Shows general console information."
    },

    memory: {
        es: "Muestra información de memoria cuando el navegador lo permite.",
        en: "Shows memory information when supported by the browser."
    },

    browser: {
        es: "Muestra información del navegador.",
        en: "Shows browser information."
    },

    screen: {
        es: "Muestra las dimensiones de la pantalla.",
        en: "Shows screen dimensions."
    },

    reload: {
        es: "Recarga CYBER CONSOLE87.",
        en: "Reloads CYBER CONSOLE87."
    },

    history: {
        es: "Muestra los comandos utilizados durante la sesión.",
        en: "Shows commands used during the session."
    },

    banner: {
        es: "Muestra el banner ASCII de CYBER CONSOLE87.",
        en: "Displays the CYBER CONSOLE87 ASCII banner."
    },

    matrix: {
        es: "Activa un efecto visual estilo Matrix.",
        en: "Activates a Matrix-style visual effect."
    },

    play: {
        es: "Abre un juego mediante el launcher. Ejemplo: !play g sector87",
        en: "Launches a game. Example: !play g sector87"
    }

};


const commands = Object.keys(commandInfo)
    .map(command => "!" + command);


/* =====================================================
   LAUNCH CONSOLE
===================================================== */

launchConsole.addEventListener("click", () => {

    home.classList.add("hidden");

    setTimeout(() => {

        terminalApp.classList.remove("hidden");

        terminalApp.style.animation =
            "terminalStart .7s ease";

        input.focus();

    }, 250);

});


/* =====================================================
   PRINT
===================================================== */

function print(text, className = "response") {

    const line = document.createElement("div");

    line.className = className;

    line.innerHTML = text;

    output.appendChild(line);

    output.scrollTop =
        output.scrollHeight;
}


function typeResponse(text, className = "response") {

    const line = document.createElement("div");

    line.className = className;

    output.appendChild(line);

    let index = 0;

    const timer = setInterval(() => {

        line.textContent =
            text.substring(0, index);

        index++;

        output.scrollTop =
            output.scrollHeight;

        if (index > text.length) {

            clearInterval(timer);

        }

    }, 2);

}


/* =====================================================
   HELP
===================================================== */

function showHelp(args) {

    const requested =
        args.trim()
            .toLowerCase()
            .replace("!", "");


    /* HELP GENERAL */

    if (!requested) {

        if (language === "es") {

            typeResponse(`
╔══════════════════════════════════════════╗
║          CYBER CONSOLE87 HELP            ║
╚══════════════════════════════════════════╝

COMANDOS DISPONIBLES

!help
!clear
!about
!status
!language
!version
!whoami
!neofetch
!system
!ping
!uptime
!weather
!snow
!stars
!random
!calc
!echo
!hello
!date
!time
!theme
!color
!fullscreen
!info
!memory
!browser
!screen
!reload
!history
!banner
!matrix

GAME LAUNCHER

!play g sector87

Para obtener información sobre un comando:

!help status

Ejemplo:

!help calc
`);

        } else {

            typeResponse(`
╔══════════════════════════════════════════╗
║          CYBER CONSOLE87 HELP            ║
╚══════════════════════════════════════════╝

AVAILABLE COMMANDS

!help
!clear
!about
!status
!language
!version
!whoami
!neofetch
!system
!ping
!uptime
!weather
!snow
!stars
!random
!calc
!echo
!hello
!date
!time
!theme
!color
!fullscreen
!info
!memory
!browser
!screen
!reload
!history
!banner
!matrix

GAME LAUNCHER

!play g sector87

To get information about a command:

!help status

Example:

!help calc
`);

        }

        return;
    }


    /* HELP ESPECÍFICO */

    if (commandInfo[requested]) {

        const description =
            commandInfo[requested][language];

        typeResponse(`
COMMAND: !${requested}

DESCRIPTION:
${description}

USAGE:
!${requested}
`);

        return;
    }


    typeResponse(
        language === "es"
            ? `No existe el comando !${requested}. Usa !help para ver la lista.`
            : `The command !${requested} does not exist. Use !help to see the list.`,
        "error"
    );

}


/* =====================================================
   EXECUTE
===================================================== */

function execute(rawCommand) {

    const command =
        rawCommand.trim();


    if (!command) return;


    history.push(command);

    historyIndex =
        history.length;


    print(`
<span class="prompt">
user@cyber87:~$
</span>
<span class="command">
${escapeHTML(command)}
</span>
`, "system");


    /* =================================================
       PREFIX CHECK
    ================================================= */

    if (!command.startsWith("!")) {

        typeResponse(
            language === "es"
                ? `ERROR: LOS COMANDOS DEBEN COMENZAR CON "!"\n\nEjemplo: !help`
                : `ERROR: COMMANDS MUST BEGIN WITH "!"\n\nExample: !help`,
            "error"
        );

        return;
    }


    const parts =
        command.split(/\s+/);


    const cmd =
        parts[0]
            .toLowerCase()
            .substring(1);


    const args =
        parts
            .slice(1)
            .join(" ");


    /* =================================================
       HELP
    ================================================= */

    if (cmd === "help") {

        showHelp(args);

        return;
    }


    /* =================================================
       PLAY
    ================================================= */

    if (cmd === "play") {

        const gameType =
            parts[1]?.toLowerCase();

        const game =
            parts[2]?.toLowerCase();


        if (
            gameType !== "g" ||
            !game
        ) {

            typeResponse(`
GAME LAUNCHER

USAGE:

!play g sector87

EXAMPLE:

!play g sector87
`, "warning");

            return;
        }


        if (game === "sector87") {

            typeResponse(
                language === "es"
                    ? `
[ GAME LAUNCHER ]

GAME: SECTOR 87
STATUS: FOUND
SERVER: ONLINE

CONNECTING.........
`
                    :
`
[ GAME LAUNCHER ]

GAME: SECTOR 87
STATUS: FOUND
SERVER: ONLINE

CONNECTING.........
`,
                "success"
            );


            setTimeout(() => {

                typeResponse(
                    language === "es"
                        ? "ACCESS GRANTED // INICIANDO SECTOR 87..."
                        : "ACCESS GRANTED // LAUNCHING SECTOR 87...",
                    "accent"
                );


                setTimeout(() => {

                    window.open(
                        "https://sector87.vercel.app/",
                        "_blank"
                    );

                }, 700);

            }, 800);


            return;
        }


        typeResponse(
            language === "es"
                ? `GAME NOT FOUND: ${game}\n\nUsa !help play`
                : `GAME NOT FOUND: ${game}\n\nUse !help play`,
            "error"
        );

        return;
    }


    /* =================================================
       CLEAR
    ================================================= */

    if (cmd === "clear") {

        output.innerHTML = "";

        return;
    }


    /* =================================================
       ABOUT
    ================================================= */

    if (cmd === "about") {

        typeResponse(`
CYBER CONSOLE87

ADVANCED DIGITAL TERMINAL SYSTEM

HTML + CSS + JavaScript

SYSTEM: ACTIVE
`);

        return;
    }


    /* =================================================
       STATUS
    ================================================= */

    if (cmd === "status") {

        typeResponse(`
SYSTEM STATUS

CORE ........ ONLINE
NETWORK ..... ONLINE
DATABASE .... ONLINE
SECURITY .... ACTIVE
SPACE ....... ACTIVE
SNOW ........ ACTIVE
TERMINAL .... READY

ALL SYSTEMS OPERATIONAL.
`);

        return;
    }


    /* =================================================
       LANGUAGE
    ================================================= */

    if (cmd === "language") {

        if (!args) {

            typeResponse(`
CURRENT LANGUAGE: ${language.toUpperCase()}

AVAILABLE:

es → Español
en → English

USAGE:

!language es
!language en
`);

            return;
        }


        const value =
            args.toLowerCase();


        if (
            value === "es" ||
            value === "spanish" ||
            value === "español"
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
            value === "en" ||
            value === "english"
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
            "LANGUAGE NOT AVAILABLE.",
            "error"
        );

        return;
    }


    /* =================================================
       VERSION
    ================================================= */

    if (cmd === "version") {

        typeResponse(`
CYBER CONSOLE87

VERSION: 3.1.0
BUILD: 2026
ENGINE: JavaScript
GRAPHICS: Canvas

STATUS: STABLE
`);

        return;
    }


    /* =================================================
       WHOAMI
    ================================================= */

    if (cmd === "whoami") {

        typeResponse(`
USER ........ user
ACCESS ...... STANDARD
SESSION ..... ACTIVE
LANGUAGE .... ${language.toUpperCase()}
`);

        return;
    }


    /* =================================================
       HELLO
    ================================================= */

    if (cmd === "hello") {

        typeResponse(
            language === "es"
                ? "HOLA, USUARIO.\nBIENVENIDO A CYBER CONSOLE87."
                : "HELLO, USER.\nWELCOME TO CYBER CONSOLE87."
        );

        return;
    }


    /* =================================================
       TIME
    ================================================= */

    if (cmd === "time") {

        typeResponse(
            new Date().toLocaleTimeString()
        );

        return;
    }


    /* =================================================
       DATE
    ================================================= */

    if (cmd === "date") {

        typeResponse(
            new Date().toLocaleDateString()
        );

        return;
    }


    /* =================================================
       PING
    ================================================= */

    if (cmd === "ping") {

        const latency =
            Math.floor(
                Math.random() * 80
            ) + 10;


        typeResponse(`
PING CYBER87

REPLY FROM SERVER
TIME = ${latency}ms

CONNECTION: STABLE
`, "success");

        return;
    }


    /* =================================================
       UPTIME
    ================================================= */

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


    /* =================================================
       WEATHER
    ================================================= */

    if (cmd === "weather") {

        typeResponse(`
TEMPERATURE .... -3°C
CONDITION ...... SNOW
WIND ........... 14 KM/H
VISIBILITY ..... 82%

SNOW SYSTEM: ACTIVE
`);

        return;
    }


    /* =================================================
       SNOW
    ================================================= */

    if (cmd === "snow") {

        typeResponse(`
SNOW SYSTEM

STATUS: ACTIVE
PARTICLES: ${snowflakes.length}
GRAVITY: ENABLED
WIND: ENABLED
`);

        return;
    }


    /* =================================================
       STARS
    ================================================= */

    if (cmd === "stars") {

        typeResponse(`
SPACE SYSTEM

STAR FIELD: ACTIVE
STARS: ${stars.length}
ANIMATION: RUNNING
`);

        return;
    }


    /* =================================================
       RANDOM
    ================================================= */

    if (cmd === "random") {

        const number =
            Math.floor(
                Math.random() * 100000
            );


        typeResponse(
            language === "es"
                ? `NÚMERO ALEATORIO: ${number}`
                : `RANDOM NUMBER: ${number}`
        );

        return;
    }


    /* =================================================
       CALC
    ================================================= */

    if (cmd === "calc") {

        if (!args) {

            typeResponse(
                "USAGE: !calc 5 + 5",
                "warning"
            );

            return;
        }


        try {

            const result =
                Function(
                    `"use strict"; return (${args})`
                )();


            typeResponse(
                `RESULT: ${result}`,
                "success"
            );

        } catch {

            typeResponse(
                "INVALID CALCULATION",
                "error"
            );

        }

        return;
    }


    /* =================================================
       ECHO
    ================================================= */

    if (cmd === "echo") {

        typeResponse(
            args ||
            (
                language === "es"
                    ? "Nada que repetir."
                    : "Nothing to echo."
            )
        );

        return;
    }


    /* =================================================
       SYSTEM
    ================================================= */

    if (cmd === "system") {

        typeResponse(`
PLATFORM:
${navigator.platform}

LANGUAGE:
${navigator.language}

CORES:
${navigator.hardwareConcurrency || "UNKNOWN"}

MEMORY:
${navigator.deviceMemory || "UNKNOWN"} GB
`);

        return;
    }


    /* =================================================
       BROWSER
    ================================================= */

    if (cmd === "browser") {

        typeResponse(
            navigator.userAgent
        );

        return;
    }


    /* =================================================
       SCREEN
    ================================================= */

    if (cmd === "screen") {

        typeResponse(`
SCREEN WIDTH: ${screen.width}
SCREEN HEIGHT: ${screen.height}

WINDOW WIDTH: ${window.innerWidth}
WINDOW HEIGHT: ${window.innerHeight}
`);

        return;
    }


    /* =================================================
       MEMORY
    ================================================= */

    if (cmd === "memory") {

        if (performance.memory) {

            typeResponse(`
USED:
${Math.round(
    performance.memory.usedJSHeapSize / 1048576
)} MB

TOTAL:
${Math.round(
    performance.memory.totalJSHeapSize / 1048576
)} MB
`);

        } else {

            typeResponse(
                "MEMORY API NOT AVAILABLE.",
                "warning"
            );

        }

        return;
    }


    /* =================================================
       INFO
    ================================================= */

    if (cmd === "info") {

        typeResponse(`
CYBER CONSOLE87

VERSION: 3.0.0
LANGUAGE: ${language.toUpperCase()}
THEME: ${currentTheme.toUpperCase()}

STARS: ${stars.length}
SNOW: ${snowflakes.length}

COMMANDS: ${commands.length}

GAME:
SECTOR 87
`);

        return;
    }


    /* =================================================
       HISTORY
    ================================================= */

    if (cmd === "history") {

        if (!history.length) {

            typeResponse(
                "HISTORY EMPTY."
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


    /* =================================================
       THEME
    ================================================= */

    if (cmd === "theme") {

        if (!args) {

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


        setTheme(
            args.toLowerCase()
        );

        return;
    }


    /* =================================================
       COLOR
    ================================================= */

    if (cmd === "color") {

        if (!args) {

            typeResponse(
                "USAGE: !color blue",
                "warning"
            );

            return;
        }


        setTheme(
            args.toLowerCase()
        );

        return;
    }


    /* =================================================
       FULLSCREEN
    ================================================= */

    if (cmd === "fullscreen") {

        if (!document.fullscreenElement) {

            document.documentElement
                .requestFullscreen()
                .catch(() => {});

        } else {

            document
                .exitFullscreen()
                .catch(() => {});

        }

        return;
    }


    /* =================================================
       RELOAD
    ================================================= */

    if (cmd === "reload") {

        typeResponse(
            "RELOADING SYSTEM...",
            "warning"
        );


        setTimeout(
            () => location.reload(),
            800
        );

        return;
    }


    /* =================================================
       BANNER
    ================================================= */

    if (cmd === "banner") {

        print(`
<pre class="accent">
 ██████╗██╗   ██╗██████╗ ███████╗██████╗
██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗
██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝
██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗
╚██████╗   ██║   ██████╔╝███████╗██║  ██║
</pre>
`);

        return;
    }


    /* =================================================
       NEOFETCH
    ================================================= */

    if (cmd === "neofetch") {

        typeResponse(`
CYBER CONSOLE87

OS ........ Cyber OS
VERSION ... 3.0.0
ENGINE .... JavaScript
GPU ....... Canvas
STARS ...... ${stars.length}
SNOW ....... ${snowflakes.length}
LANGUAGE ... ${language.toUpperCase()}
STATUS ..... ONLINE
`);

        return;
    }


    /* =================================================
       MATRIX
    ================================================= */

    if (cmd === "matrix") {

        startMatrix();

        return;
    }


    /* =================================================
       UNKNOWN COMMAND
    ================================================= */

    typeResponse(
        language === "es"
            ? `COMANDO NO ENCONTRADO: !${cmd}\n\nUsa !help para ver los comandos disponibles.`
            : `COMMAND NOT FOUND: !${cmd}\n\nUse !help to see available commands.`,
        "error"
    );

}


/* =====================================================
   THEME
===================================================== */

function setTheme(theme) {

    const themes = {

        blue: "#72baff",
        green: "#6dffb0",
        red: "#ff7070",
        purple: "#c28cff"

    };


    if (!themes[theme]) {

        typeResponse(
            "THEME NOT FOUND",
            "error"
        );

        return;
    }


    document.documentElement
        .style
        .setProperty(
            "--accent",
            themes[theme]
        );


    currentTheme =
        theme;


    typeResponse(
        `THEME CHANGED TO ${theme.toUpperCase()}`,
        "success"
    );

}


/* =====================================================
   ENTER
===================================================== */

input.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            execute(input.value);

            input.value = "";

        }

    }
);


/* =====================================================
   HISTORY
===================================================== */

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


/* =====================================================
   TAB AUTOCOMPLETE
===================================================== */

input.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Tab") return;

        event.preventDefault();


        const value =
            input.value.toLowerCase();


        const match =
            commands.find(
                command =>
                    command.startsWith(value)
            );


        if (match) {

            input.value =
                match;

        }

    }
);


/* =====================================================
   MATRIX
===================================================== */

function startMatrix() {

    const chars =
        "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    const old =
        document.getElementById("matrix");


    if (old) old.remove();


    const canvas =
        document.createElement("canvas");


    canvas.id =
        "matrix";


    canvas.style.position =
        "fixed";

    canvas.style.inset =
        "0";

    canvas.style.zIndex =
        "50";

    canvas.style.background =
        "#000";


    document.body.appendChild(canvas);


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

        clearInterval(matrixTimer);

        canvas.remove();

    }, 7000);

}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(text) {

    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


/* =====================================================
   SPACE
===================================================== */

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
                Math.random() *
                .5 + .1,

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


    for (
        const star of stars
    ) {

        star.y +=
            star.speed;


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


/* =====================================================
   SNOW
===================================================== */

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
                Math.random() *
                .8 - .4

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


snow.width =
    window.innerWidth;

snow.height =
    window.innerHeight;


createSnow();
animateSnow();


/* =====================================================
   RESIZE
===================================================== */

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


/* =====================================================
   START MESSAGE
===================================================== */

print(`
╔════════════════════════════════════════════╗
║        CYBER CONSOLE87                    ║
║                                            ║
║        SYSTEM INITIALIZED                 ║
║        CORE ........ ONLINE               ║
║        NETWORK ..... ONLINE               ║
║        SECURITY .... ACTIVE               ║
║                                            ║
║        Type "!help" to begin.             ║
╚════════════════════════════════════════════╝
`, "success");