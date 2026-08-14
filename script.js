/* =====================================================
   CYBER CONSOLE87
   VERSION 3.0
===================================================== */


const input =
    document.getElementById("command");

const output =
    document.getElementById("output");

const languageStatus =
    document.getElementById("languageStatus");

const space =
    document.getElementById("space");

const snow =
    document.getElementById("snow");

const home =
    document.getElementById("home");

const terminalApp =
    document.getElementById("terminalApp");

const launchConsole =
    document.getElementById("launchConsole");


/* =====================================================
   CONFIG
===================================================== */

let language = "es";

let history = [];

let historyIndex = -1;

let currentTheme = "blue";

let stars = [];

let snowflakes = [];


/* =====================================================
   COMMANDS
===================================================== */

const commands = [

    "help",
    "clear",
    "about",
    "status",
    "language",
    "version",
    "whoami",
    "neofetch",
    "system",
    "ping",
    "uptime",
    "weather",
    "snow",
    "stars",
    "random",
    "calc",
    "echo",
    "hello",
    "date",
    "time",
    "theme",
    "color",
    "fullscreen",
    "info",
    "memory",
    "browser",
    "screen",
    "reload",
    "history",
    "banner",
    "matrix",
    "play"
];


/* =====================================================
   PRINT
===================================================== */

function print(text, className = "response") {

    const line =
        document.createElement("div");

    line.className =
        className;

    line.innerHTML =
        text;

    output.appendChild(line);

    output.scrollTop =
        output.scrollHeight;
}


function typeResponse(
    text,
    className = "response"
) {

    const line =
        document.createElement("div");

    line.className =
        className;

    output.appendChild(line);

    let index = 0;

    const timer =
        setInterval(() => {

            line.textContent =
                text.substring(
                    0,
                    index
                );

            index++;

            output.scrollTop =
                output.scrollHeight;

            if (
                index >
                text.length
            ) {

                clearInterval(timer);

            }

        }, 2);
}


/* =====================================================
   LANGUAGE
===================================================== */

const lang = {

    es: {

        help: `
╔════════════════════════════════════════════╗
║           CYBER CONSOLE87 HELP             ║
╚════════════════════════════════════════════╝

!help
  Muestra esta lista de comandos.

!help status
  Explica qué hace el comando status.

!status
  Muestra el estado actual del sistema.

!about
  Información sobre CYBER CONSOLE87.

!version
  Muestra la versión actual.

!whoami
  Muestra información del usuario.

!system
  Información del sistema y hardware.

!browser
  Muestra información del navegador.

!screen
  Muestra información de la pantalla.

!ping
  Simula una prueba de conexión.

!uptime
  Muestra el tiempo que lleva activa la consola.

!date
  Muestra la fecha actual.

!time
  Muestra la hora actual.

!random
  Genera un número aleatorio.

!calc
  Calculadora.
  Ejemplo: !calc 25 * 4

!echo
  Repite un mensaje.
  Ejemplo: !echo hola mundo

!language
  Cambia el idioma.
  Ejemplo: !language en

!theme
  Cambia el tema.
  Ejemplo: !theme green

!snow
  Información del sistema de nieve.

!stars
  Información del sistema espacial.

!matrix
  Activa el efecto Matrix.

!fullscreen
  Activa pantalla completa.

!history
  Muestra el historial.

!banner
  Muestra el banner ASCII.

!neofetch
  Muestra información visual del sistema.

!info
  Información general de la consola.

!clear
  Limpia la terminal.

!reload
  Recarga CYBER CONSOLE87.

!play
  Comandos relacionados con juegos.

!play g sector87
  Abre SECTOR 87.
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

Advanced Digital Terminal System.

HTML + CSS + JavaScript

SYSTEM: ACTIVE
VERSION: 3.0.0
`,

        status: `
SYSTEM STATUS

CORE ........ ONLINE
NETWORK ..... ONLINE
DATABASE .... ONLINE
SECURITY .... ACTIVE
SPACE ....... ACTIVE
SNOW ........ ACTIVE
TERMINAL .... READY

TODOS LOS SISTEMAS OPERATIVOS.
`,

        hello: `
HOLA, USUARIO.

BIENVENIDO A
CYBER CONSOLE87.
`

    },


    en: {

        help: `
╔════════════════════════════════════════════╗
║           CYBER CONSOLE87 HELP             ║
╚════════════════════════════════════════════╝

!help
  Shows this command list.

!help status
  Explains what the status command does.

!status
  Shows the current system status.

!about
  Information about CYBER CONSOLE87.

!version
  Shows the current version.

!whoami
  Shows user information.

!system
  Shows system and hardware information.

!browser
  Shows browser information.

!screen
  Shows screen information.

!ping
  Simulates a connection test.

!uptime
  Shows console uptime.

!date
  Shows the current date.

!time
  Shows the current time.

!random
  Generates a random number.

!calc
  Calculator.
  Example: !calc 25 * 4

!echo
  Repeats a message.
  Example: !echo hello world

!language
  Changes the language.
  Example: !language en

!theme
  Changes the theme.
  Example: !theme green

!snow
  Snow system information.

!stars
  Space system information.

!matrix
  Activates Matrix effect.

!fullscreen
  Enables fullscreen.

!history
  Shows command history.

!banner
  Shows ASCII banner.

!neofetch
  Shows system information.

!info
  General console information.

!clear
  Clears the terminal.

!reload
  Reloads CYBER CONSOLE87.

!play
  Game-related commands.

!play g sector87
  Opens SECTOR 87.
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

Advanced Digital Terminal System.

HTML + CSS + JavaScript

SYSTEM: ACTIVE
VERSION: 3.0.0
`,

        status: `
SYSTEM STATUS

CORE ........ ONLINE
NETWORK ..... ONLINE
DATABASE .... ONLINE
SECURITY .... ACTIVE
SPACE ....... ACTIVE
SNOW ........ ACTIVE
TERMINAL .... READY

ALL SYSTEMS OPERATIONAL.
`,

        hello: `
HELLO, USER.

WELCOME TO
CYBER CONSOLE87.
`

    }

};


function T(key) {

    return (
        lang[language][key] || ""
    );

}


/* =====================================================
   EXECUTE COMMAND
===================================================== */

function execute(rawCommand) {

    const command =
        rawCommand.trim();

    if (!command)
        return;


    /* =============================================
       REQUIRE !
    ============================================= */

    if (
        !command.startsWith("!")
    ) {

        typeResponse(

            language === "es"

                ? 'ERROR: Todos los comandos deben comenzar con "!". Escribe !help.'

                : 'ERROR: All commands must start with "!". Type !help.',

            "warning"

        );

        return;
    }


    /* =============================================
       REMOVE !
    ============================================= */

    const cleanCommand =
        command
            .slice(1)
            .trim();


    if (!cleanCommand)
        return;


    /* HISTORY */

    history.push(command);

    historyIndex =
        history.length;


    /* PRINT COMMAND */

    print(`

<span class="prompt">
user@cyber87:~$
</span>

<span class="command">
${escapeHTML(command)}
</span>

`, "system");


    /* PARSE */

    const parts =
        cleanCommand
            .split(/\s+/);


    const cmd =
        parts[0]
            .toLowerCase();


    const args =
        parts
            .slice(1)
            .join(" ");


    /* =================================================
       HELP
    ================================================= */

    if (cmd === "help") {

        if (
            args.toLowerCase() ===
            "status"
        ) {

            typeResponse(

                language === "es"

                    ? `
!status

Muestra el estado actual de
los sistemas de CYBER CONSOLE87.

Ejemplo:

!status
`

                    : `
!status

Shows the current status of
CYBER CONSOLE87 systems.

Example:

!status
`

            );

            return;
        }


        typeResponse(
            T("help")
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

        typeResponse(
            T("about")
        );

        return;
    }


    /* =================================================
       STATUS
    ================================================= */

    if (cmd === "status") {

        typeResponse(
            T("status")
        );

        return;
    }


    /* =================================================
       HELLO
    ================================================= */

    if (cmd === "hello") {

        typeResponse(
            T("hello")
        );

        return;
    }


    /* =================================================
       VERSION
    ================================================= */

    if (cmd === "version") {

        typeResponse(`
CYBER CONSOLE87

VERSION: 3.0.0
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
       LANGUAGE
    ================================================= */

    if (cmd === "language") {

        if (!args) {

            typeResponse(
                T("language")
            );

            return;
        }


        const value =
            args.toLowerCase();


        if (
            value === "es" ||
            value === "spanish" ||
            value === "español"
        ) {

            language =
                "es";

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

            language =
                "en";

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


    /* =================================================
       TIME
    ================================================= */

    if (cmd === "time") {

        typeResponse(
            new Date()
                .toLocaleTimeString()
        );

        return;
    }


    /* =================================================
       DATE
    ================================================= */

    if (cmd === "date") {

        typeResponse(
            new Date()
                .toLocaleDateString()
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

                language === "es"

                    ? "Uso: !calc 5 + 5"

                    : "Usage: !calc 5 + 5",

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

        if (
            performance.memory
        ) {

            typeResponse(`

USED:
${Math.round(
    performance.memory.usedJSHeapSize /
    1048576
)} MB

TOTAL:
${Math.round(
    performance.memory.totalJSHeapSize /
    1048576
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

LANGUAGE:
${language.toUpperCase()}

THEME:
${currentTheme.toUpperCase()}

STARS:
${stars.length}

SNOW:
${snowflakes.length}

COMMANDS:
${commands.length}

VERSION:
3.0.0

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


        setTheme(args);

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


        setTheme(args);

        return;
    }


    /* =================================================
       FULLSCREEN
    ================================================= */

    if (cmd === "fullscreen") {

        if (
            !document.fullscreenElement
        ) {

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

███████╗██████╗
██╔════╝██╔══██╗
███████╗██████╔╝
╚════██║██╔══██╗
███████║██║  ██║
╚══════╝╚═╝  ╚═╝

      CYBER CONSOLE87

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

OS ........ CYBER OS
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
       PLAY
    ================================================= */

    if (cmd === "play") {

        const gameArgs =
            args
                .toLowerCase()
                .split(/\s+/);


        if (
            gameArgs[0] === "g" &&
            gameArgs[1] === "sector87"
        ) {

            typeResponse(`

╔════════════════════════════════════╗
║        SECTOR 87 LAUNCHER          ║
╚════════════════════════════════════╝

GAME ........ SECTOR 87
MODE ........ WEB
STATUS ...... LAUNCHING...

`);

            setTimeout(() => {

                window.location.href =
                    "https://sector87.vercel.app/";

            }, 700);

            return;
        }


        typeResponse(`

PLAY COMMANDS

!play g sector87

Launches SECTOR 87.

`, "warning");

        return;
    }


    /* =================================================
       UNKNOWN
    ================================================= */

    typeResponse(

        language === "es"

            ? `Comando no encontrado: ${cmd}`

            : `Command not found: ${cmd}`,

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

        if (
            event.key === "Enter"
        ) {

            execute(
                input.value
            );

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

        if (
            event.key === "ArrowUp"
        ) {

            event.preventDefault();


            if (!history.length)
                return;


            historyIndex =
                Math.max(
                    0,
                    historyIndex - 1
                );


            input.value =
                history[
                    historyIndex
                ];

        }


        if (
            event.key === "ArrowDown"
        ) {

            event.preventDefault();


            historyIndex =
                Math.min(
                    history.length,
                    historyIndex + 1
                );


            input.value =
                history[
                    historyIndex
                ] || "";

        }

    }
);


/* =====================================================
   TAB AUTOCOMPLETE
===================================================== */

input.addEventListener(
    "keydown",
    event => {

        if (
            event.key !== "Tab"
        )
            return;


        event.preventDefault();


        const value =
            input.value
                .toLowerCase();


        const clean =
            value.startsWith("!")
                ? value.slice(1)
                : value;


        const match =
            commands.find(
                command =>
                    command.startsWith(
                        clean
                    )
            );


        if (match) {

            input.value =
                "!" + match;

        }

    }
);


/* =====================================================
   LAUNCH CONSOLE
===================================================== */

launchConsole.addEventListener(
    "click",
    () => {

        home.classList.add(
            "hidden"
        );


        setTimeout(() => {

            terminalApp.classList.remove(
                "hidden"
            );

            input.focus();

        }, 350);

    }
);


/* =====================================================
   MATRIX
===================================================== */

function startMatrix() {

    const chars =
        "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    const old =
        document.getElementById(
            "matrix"
        );


    if (old)
        old.remove();


    const canvas =
        document.createElement(
            "canvas"
        );


    canvas.id =
        "matrix";


    canvas.style.position =
        "fixed";

    canvas.style.inset =
        "0";

    canvas.style.zIndex =
        "200";

    canvas.style.background =
        "#000";


    document.body.appendChild(
        canvas
    );


    const ctx =
        canvas.getContext(
            "2d"
        );


    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;


    const columns =
        Math.floor(
            canvas.width / 16
        );


    const drops =
        Array(columns)
            .fill(1);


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


    const timer =
        setInterval(
            draw,
            50
        );


    setTimeout(() => {

        clearInterval(timer);

        canvas.remove();

    }, 7000);

}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(text) {

    return text

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


/* =====================================================
   SPACE
===================================================== */

const spaceCtx =
    space.getContext("2d");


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


    spaceCtx.globalAlpha =
        1;


    requestAnimationFrame(
        animateStars
    );

}


/* =====================================================
   SNOW
===================================================== */

const snowCtx =
    snow.getContext("2d");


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
                Math.random() *
                3 + 1,

            speed:
                Math.random() *
                2 + 1,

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
   START
===================================================== */

resizeSpace();

createStars();

animateStars();


snow.width =
    window.innerWidth;

snow.height =
    window.innerHeight;

createSnow();

animateSnow();


/* =====================================================
   INITIAL MESSAGE
===================================================== */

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