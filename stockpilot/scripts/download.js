"use strict";

// ======================================================
// STOCKPILOT — СТРАНИЦА ЗАГРУЗКИ КЛИЕНТОВ
// ======================================================
// Все сборки описаны в одном месте (BUILDS ниже).
// Чтобы опубликовать новую сборку:
//   1. загрузите файл в GitHub Release с ТОЧНО таким именем, как в `file`;
//   2. поставьте `available: true` — кнопка станет активной.
// Для нового релиза достаточно поменять VERSION.
// Платформы: Windows (x64), Linux (amd64, arm64), macOS (Apple Silicon / arm64).
// Тексты на EN / DE / RU лежат в объекте TEXT.

(function () {
  const REPO = "https://github.com/rasellaky-maker/StockPilot";
  const VERSION = "1.0.0";
  const TAG = "v" + VERSION;
  const RELEASE_URL = REPO + "/releases/tag/" + TAG;
  const ALL_RELEASES_URL = REPO + "/releases";
  const FILE_BASE = REPO + "/releases/download/" + TAG + "/";

  const BUILDS = [
    {
      id: "win-gui",
      os: "windows",
      type: "gui",
      file: "StockPilot-WinForms_" + VERSION + "_win-x64.zip",
      exe: "StockPilot.exe",
      format: "ZIP",
      arch: "x64",
      available: false
    },
    {
      id: "win-cli",
      os: "windows",
      type: "cli",
      file: "StockPilot-Console_" + VERSION + "_win-x64.zip",
      exe: "StockPilot.Console.exe",
      format: "ZIP",
      arch: "x64",
      available: true
    },
    {
      id: "win-arm64",
      os: "windows",
      type: "cli",
      file: "StockPilot-Console_" + VERSION + "_win-arm64.zip",
      exe: "StockPilot.Console.exe",
      format: "ZIP",
      arch: "arm64",
      available: true
    },
    {
      id: "linux-cli",
      os: "linux",
      type: "cli",
      file: "console-stock-pilot_" + VERSION + "_amd64.deb",
      exe: "console-stock-pilot",
      format: ".deb",
      arch: "amd64 / x86_64",
      available: true
    },
    {
      id: "linux-arm64",
      os: "linux",
      type: "cli",
      file: "console-stock-pilot_" + VERSION + "_arm64.deb",
      exe: "console-stock-pilot",
      format: ".deb",
      arch: "arm64 / aarch64",
      available: true
    },
    {
      id: "mac-cli",
      os: "macos",
      type: "cli",
      file: "StockPilot-Console_" + VERSION + "_macOS-arm64.zip",
      exe: "ConsoleStockPilot",
      format: "ZIP",
      arch: "arm64 (Apple Silicon)",
      available: true
    }
  ];

  // ---------------------------------------------------
  // Тексты
  // ---------------------------------------------------
  const TEXT = {
    en: {
      title: "Download StockPilot",
      lead: "Official clients for Windows, Linux and macOS in one release. Pick by operating system and interface: a desktop app with windows (WinForms) or a text app for the terminal (console).",
      version: "Version",
      notes: "Release notes",
      all: "All releases",
      detected: { windows: "Windows", linux: "Linux", mac: "macOS", mobile: "a mobile device", unknown: "your system" },
      recommended: "Recommended for",
      recBadge: "Recommended",
      noBuild: "There is no StockPilot client for {os} yet. You can still use the website in your browser.",
      noBuildBtn: "Open the market",
      filterLabel: "Show builds for",
      filters: { all: "All", windows: "Windows", linux: "Linux", macos: "macOS" },
      os: { windows: "Windows", linux: "Linux", macos: "macOS" },
      type: { gui: "Desktop app", cli: "Console" },
      typeLong: { gui: "WinForms · windows, buttons, forms", cli: "CLI · text in the terminal" },
      spec: { platform: "Platform", interface: "Interface", format: "Format", arch: "Architecture", file: "File" },
      download: "Download",
      soon: "Not published yet",
      soonNote: "This build is not in the {tag} release yet.",
      watch: "Watch GitHub releases",
      installTitle: "Installation",
      reqTitle: "Requirements",
      copy: "Copy",
      copied: "Copied",
      builds: {
        "win-gui": {
          name: "StockPilot for Windows",
          summary: "The full desktop client with a graphical interface: log in, browse the market and work with your wallet in a normal window.",
          req: ["Windows 10 or 11, 64-bit", "Mouse and keyboard"],
          steps: [
            { t: "Download the ZIP archive with the button above." },
            { t: "Right-click the archive and choose “Extract All…”. Do not run the app from inside the ZIP." },
            { t: "Open the extracted folder and double-click {exe}." }
          ],
          note: "If Windows SmartScreen warns about an unknown app, open “More info” and choose “Run anyway” — but only if you downloaded the file from this page."
        },
        "win-cli": {
          name: "StockPilot Console for Windows",
          summary: "The same client as a text interface. Starts in PowerShell or Command Prompt, needs no desktop, and is light on resources.",
          req: ["Windows 10 or 11, 64-bit", "PowerShell or Command Prompt"],
          steps: [
            { t: "Download the ZIP archive with the button above." },
            { t: "Extract it into any folder, for example C:\\StockPilot." },
            { t: "Open a terminal in that folder and start the app:", c: ".\\{exe}" }
          ],
          note: "Run it from a terminal. Double-clicking opens a window that closes as soon as the program ends."
        },
        "win-arm64": {
          name: "StockPilot Console for Windows (ARM64)",
          summary: "The same client as a text interface. Starts in PowerShell or Command Prompt, needs no desktop, and is light on resources.",
          req: ["Windows 11, 64-bit ARM", "PowerShell or Command Prompt"],
          steps: [
            { t: "Download the ZIP archive with the button above." },
            { t: "Extract it into any folder, for example C:\\StockPilot." },
            { t: "Open a terminal in that folder and start the app:", c: ".\\{exe}" }
          ],
          note: "Run it from a terminal. Double-clicking opens a window that closes as soon as the program ends."
        },
        "linux-cli": {
          name: "StockPilot Console for Linux (x64)",
          summary: "A terminal client for Debian and Ubuntu on regular 64-bit Intel and AMD computers. It runs in the shell, also over SSH, and has no graphical interface.",
          req: ["Debian, Ubuntu or a compatible distribution", "64-bit Intel / AMD (amd64 / x86_64)", "sudo rights to install"],
          steps: [
            { t: "Download the .deb package:", c: "wget {url}" },
            { t: "Install it:", c: "sudo apt install ./{file}" },
            { t: "Start it from any terminal:", c: "{exe}" }
          ],
          note: "Not sure which Linux package you need? Run uname -m: x86_64 means this package, aarch64 means the ARM64 build. Remove the program at any time with: sudo apt remove console-stock-pilot"
        },
        "linux-arm64": {
          name: "StockPilot Console for Linux (ARM64)",
          summary: "The same terminal client for 64-bit ARM systems: ARM servers and cloud instances, Linux virtual machines on Apple Silicon Macs, and 64-bit Raspberry Pi OS.",
          req: ["Debian, Ubuntu or a compatible distribution", "64-bit ARM (arm64 / aarch64)", "sudo rights to install"],
          steps: [
            { t: "Download the .deb package:", c: "wget {url}" },
            { t: "Install it:", c: "sudo apt install ./{file}" },
            { t: "Start it from any terminal:", c: "{exe}" }
          ],
          note: "Check your architecture with uname -m — it must print aarch64. Remove the program at any time with: sudo apt remove console-stock-pilot"
        },
        "mac-cli": {
          name: "StockPilot Console for macOS",
          summary: "The console client for Macs with Apple Silicon (M1 and newer). It runs in the Terminal app and is light on resources.",
          req: ["macOS 12 Monterey or later", "Mac with Apple Silicon (M1, M2, M3, M4 …)", "Terminal app"],
          steps: [
            { t: "Download the ZIP archive with the button above and open it in Finder. A folder named osx-arm64 appears in Downloads." },
            { t: "Open Terminal and go to that folder:", c: "cd ~/Downloads/osx-arm64" },
            { t: "Remove the quarantine flag that macOS puts on downloaded files, otherwise the program will not start:", c: "xattr -dr com.apple.quarantine {exe}" },
            { t: "Start the program:", c: "./{exe}" }
          ],
          note: "macOS blocks unsigned programs from the internet. The xattr command only removes that block for this one file — run it only for a file you downloaded from this page. If you see “permission denied”, run chmod +x {exe} once. Intel-based Macs are not supported."
        }
      },
      compareTitle: "Which one should I choose?",
      compareLead: "Both interfaces are the same product. The difference is how you use it.",
      compare: {
        head: ["", "Desktop app (WinForms)", "Console (CLI)"],
        rows: [
          ["Looks like", "Windows, buttons, forms", "Text in a terminal"],
          ["You control it with", "Mouse and keyboard", "Keyboard only"],
          ["Available for", "Windows", "Windows, Linux (x64, ARM64) and macOS (Apple Silicon)"],
          ["Works on a server or over SSH", "No", "Yes"],
          ["Pick it if", "You use a Windows PC every day", "You prefer the terminal, or run Linux or a Mac"]
        ]
      },
      verifyTitle: "Check the file after downloading",
      verifyLead: "Print the SHA-256 checksum of the file and compare it with the value in the release notes on GitHub.",
      verifyWin: "Windows (PowerShell)",
      verifyLinux: "Linux",
      verifyMac: "macOS",
      faqTitle: "Questions",
      faq: [
        ["Which Linux package do I need: amd64 or arm64?", "Run uname -m in a terminal. x86_64 means the amd64 package, aarch64 means the arm64 package. The arm64 package is for ARM servers, Linux virtual machines on Apple Silicon and 64-bit Raspberry Pi OS."],
        ["Does it run on an Intel Mac?", "Not at the moment. The macOS build is made for Apple Silicon (M1 and newer) only."],
        ["macOS says the file is from an unidentified developer or will not open.", "Open Terminal in the extracted folder and run xattr -dr com.apple.quarantine ConsoleStockPilot, then start the program with ./ConsoleStockPilot. The step-by-step guide is in the macOS card above."],
        ["I use Fedora, Arch or another distribution.", "Only .deb packages for Debian-based systems (amd64 and arm64) are published at the moment. Other formats are not available in this release."],
        ["Do I need an account?", "The desktop client has a sign-in and registration window, so you will need an account to use it. The website works without one."],
        ["Where do I report a problem?", "Open an issue on the project’s GitHub page and mention your operating system and the version number."]
      ],
      footer: "StockPilot client downloads · Official GitHub release",
      back: "Back to site ↑",
      noscript: "Enable JavaScript to see all builds, or download the Linux package directly:"
    },

    de: {
      title: "StockPilot herunterladen",
      lead: "Offizielle Clients für Windows, Linux und macOS in einem Release. Wähle nach Betriebssystem und Oberfläche: Desktop-App mit Fenstern (WinForms) oder Textanwendung für das Terminal (Konsole).",
      version: "Version",
      notes: "Release Notes",
      all: "Alle Releases",
      detected: { windows: "Windows", linux: "Linux", mac: "macOS", mobile: "ein Mobilgerät", unknown: "dein System" },
      recommended: "Empfohlen für",
      recBadge: "Empfohlen",
      noBuild: "Für {os} gibt es noch keinen StockPilot-Client. Du kannst die Webseite weiterhin im Browser nutzen.",
      noBuildBtn: "Zum Markt",
      filterLabel: "Builds anzeigen für",
      filters: { all: "Alle", windows: "Windows", linux: "Linux", macos: "macOS" },
      os: { windows: "Windows", linux: "Linux", macos: "macOS" },
      type: { gui: "Desktop-App", cli: "Konsole" },
      typeLong: { gui: "WinForms · Fenster, Buttons, Formulare", cli: "CLI · Text im Terminal" },
      spec: { platform: "Plattform", interface: "Oberfläche", format: "Format", arch: "Architektur", file: "Datei" },
      download: "Herunterladen",
      soon: "Noch nicht veröffentlicht",
      soonNote: "Dieser Build ist im Release {tag} noch nicht enthalten.",
      watch: "GitHub-Releases beobachten",
      installTitle: "Installation",
      reqTitle: "Voraussetzungen",
      copy: "Kopieren",
      copied: "Kopiert",
      builds: {
        "win-gui": {
          name: "StockPilot für Windows",
          summary: "Der vollständige Desktop-Client mit grafischer Oberfläche: Anmelden, Markt ansehen und die Wallet in einem normalen Fenster nutzen.",
          req: ["Windows 10 oder 11, 64-Bit", "Maus und Tastatur"],
          steps: [
            { t: "Lade das ZIP-Archiv mit dem Button oben herunter." },
            { t: "Rechtsklick auf das Archiv und „Alle extrahieren…“ wählen. Die App nicht direkt aus dem ZIP starten." },
            { t: "Den entpackten Ordner öffnen und {exe} doppelklicken." }
          ],
          note: "Warnt Windows SmartScreen vor einer unbekannten App, wähle „Weitere Informationen“ und „Trotzdem ausführen“ — aber nur, wenn du die Datei von dieser Seite geladen hast."
        },
        "win-cli": {
          name: "StockPilot Konsole für Windows",
          summary: "Derselbe Client als Textoberfläche. Läuft in PowerShell oder Eingabeaufforderung, braucht keinen Desktop und ist ressourcenschonend.",
          req: ["Windows 10 oder 11, 64-Bit", "PowerShell oder Eingabeaufforderung"],
          steps: [
            { t: "Lade das ZIP-Archiv mit dem Button oben herunter." },
            { t: "Entpacke es in einen beliebigen Ordner, z. B. C:\\StockPilot." },
            { t: "Öffne in diesem Ordner ein Terminal und starte die App:", c: ".\\{exe}" }
          ],
          note: "Starte sie im Terminal. Ein Doppelklick öffnet ein Fenster, das sich sofort wieder schließt."
        },
        "win-arm64": {
          name: "StockPilot Konsole für Windows (ARM64)",
          summary: "Derselbe Client als Textoberfläche. Läuft in PowerShell oder Eingabeaufforderung, braucht keinen Desktop und ist ressourcenschonend.",
          req: ["Windows 11, 64-Bit ARM", "PowerShell oder Eingabeaufforderung"],
          steps: [
            { t: "Lade das ZIP-Archiv mit dem Button oben herunter." },
            { t: "Entpacke es in einen beliebigen Ordner, z. B. C:\\StockPilot." },
            { t: "Öffne in diesem Ordner ein Terminal und starte die App:", c: ".\\{exe}" }
          ],
          note: "Starte sie im Terminal. Ein Doppelklick öffnet ein Fenster, das sich sofort wieder schließt."
        },
        "linux-cli": {
          name: "StockPilot Konsole für Linux (x64)",
          summary: "Ein Terminal-Client für Debian und Ubuntu auf üblichen 64-Bit-Intel- und AMD-Rechnern. Er läuft in der Shell, auch über SSH, und hat keine grafische Oberfläche.",
          req: ["Debian, Ubuntu oder kompatible Distribution", "64-Bit Intel / AMD (amd64 / x86_64)", "sudo-Rechte für die Installation"],
          steps: [
            { t: "Das .deb-Paket herunterladen:", c: "wget {url}" },
            { t: "Installieren:", c: "sudo apt install ./{file}" },
            { t: "In jedem Terminal starten:", c: "{exe}" }
          ],
          note: "Unsicher, welches Linux-Paket du brauchst? Führe uname -m aus: x86_64 bedeutet dieses Paket, aarch64 das ARM64-Paket. Jederzeit entfernbar mit: sudo apt remove console-stock-pilot"
        },
        "linux-arm64": {
          name: "StockPilot Konsole für Linux (ARM64)",
          summary: "Derselbe Terminal-Client für 64-Bit-ARM-Systeme: ARM-Server und Cloud-Instanzen, Linux-VMs auf Apple-Silicon-Macs und das 64-Bit-Raspberry-Pi-OS.",
          req: ["Debian, Ubuntu oder kompatible Distribution", "64-Bit ARM (arm64 / aarch64)", "sudo-Rechte für die Installation"],
          steps: [
            { t: "Das .deb-Paket herunterladen:", c: "wget {url}" },
            { t: "Installieren:", c: "sudo apt install ./{file}" },
            { t: "In jedem Terminal starten:", c: "{exe}" }
          ],
          note: "Prüfe deine Architektur mit uname -m — die Ausgabe muss aarch64 sein. Jederzeit entfernbar mit: sudo apt remove console-stock-pilot"
        },
        "mac-cli": {
          name: "StockPilot Konsole für macOS",
          summary: "Der Konsolen-Client für Macs mit Apple Silicon (M1 und neuer). Er läuft in der Terminal-App und ist ressourcenschonend.",
          req: ["macOS 12 Monterey oder neuer", "Mac mit Apple Silicon (M1, M2, M3, M4 …)", "Terminal-App"],
          steps: [
            { t: "Lade das ZIP-Archiv mit dem Button oben herunter und öffne es im Finder. Im Ordner „Downloads“ erscheint ein Ordner namens osx-arm64." },
            { t: "Öffne das Terminal und wechsle in diesen Ordner:", c: "cd ~/Downloads/osx-arm64" },
            { t: "Entferne die Quarantäne-Markierung, die macOS an heruntergeladene Dateien hängt, sonst startet das Programm nicht:", c: "xattr -dr com.apple.quarantine {exe}" },
            { t: "Starte das Programm:", c: "./{exe}" }
          ],
          note: "macOS blockiert nicht signierte Programme aus dem Internet. Der Befehl xattr hebt diese Sperre nur für diese eine Datei auf — führe ihn nur für eine Datei aus, die du von dieser Seite geladen hast. Erscheint „Permission denied“, führe einmalig chmod +x {exe} aus. Macs mit Intel-Prozessor werden nicht unterstützt."
        }
      },
      compareTitle: "Welche Version passt zu mir?",
      compareLead: "Beide Oberflächen sind dasselbe Produkt. Der Unterschied liegt in der Bedienung.",
      compare: {
        head: ["", "Desktop-App (WinForms)", "Konsole (CLI)"],
        rows: [
          ["Sieht aus wie", "Fenster, Buttons, Formulare", "Text im Terminal"],
          ["Bedienung", "Maus und Tastatur", "Nur Tastatur"],
          ["Verfügbar für", "Windows", "Windows, Linux (x64, ARM64) und macOS (Apple Silicon)"],
          ["Läuft auf Server / über SSH", "Nein", "Ja"],
          ["Wähle sie, wenn", "du täglich einen Windows-PC nutzt", "du das Terminal magst oder Linux bzw. einen Mac nutzt"]
        ]
      },
      verifyTitle: "Datei nach dem Download prüfen",
      verifyLead: "Gib die SHA-256-Prüfsumme der Datei aus und vergleiche sie mit dem Wert in den Release Notes auf GitHub.",
      verifyWin: "Windows (PowerShell)",
      verifyLinux: "Linux",
      verifyMac: "macOS",
      faqTitle: "Fragen",
      faq: [
        ["Welches Linux-Paket brauche ich: amd64 oder arm64?", "Führe uname -m im Terminal aus. x86_64 bedeutet das amd64-Paket, aarch64 das arm64-Paket. Das arm64-Paket ist für ARM-Server, Linux-VMs auf Apple Silicon und das 64-Bit-Raspberry-Pi-OS."],
        ["Läuft es auf einem Intel-Mac?", "Aktuell nicht. Der macOS-Build ist nur für Apple Silicon (M1 und neuer) gebaut."],
        ["macOS meldet einen nicht verifizierten Entwickler oder öffnet die Datei nicht.", "Öffne das Terminal im entpackten Ordner und führe xattr -dr com.apple.quarantine ConsoleStockPilot aus, starte das Programm dann mit ./ConsoleStockPilot. Die Schritt-für-Schritt-Anleitung steht in der macOS-Karte oben."],
        ["Ich nutze Fedora, Arch oder eine andere Distribution.", "Aktuell werden nur .deb-Pakete für Debian-basierte Systeme (amd64 und arm64) veröffentlicht. Andere Formate gibt es in diesem Release nicht."],
        ["Brauche ich ein Konto?", "Der Desktop-Client hat ein Fenster für Anmeldung und Registrierung, du brauchst also ein Konto. Die Webseite funktioniert ohne."],
        ["Wo melde ich ein Problem?", "Erstelle ein Issue auf der GitHub-Seite des Projekts und nenne dein Betriebssystem und die Versionsnummer."]
      ],
      footer: "StockPilot Client-Downloads · Offizielles GitHub-Release",
      back: "Zur Startseite ↑",
      noscript: "Aktiviere JavaScript, um alle Builds zu sehen, oder lade das Linux-Paket direkt herunter:"
    },

    ru: {
      title: "Скачать StockPilot",
      lead: "Официальные клиенты для Windows, Linux и macOS в одном релизе. Выбирайте по операционной системе и типу интерфейса: настольное приложение с окнами (WinForms) или текстовое приложение для терминала (консоль).",
      version: "Версия",
      notes: "Описание релиза",
      all: "Все релизы",
      detected: { windows: "Windows", linux: "Linux", mac: "macOS", mobile: "мобильного устройства", unknown: "вашей системы" },
      recommended: "Рекомендуем для",
      recBadge: "Рекомендуем",
      noBuild: "Для {os} клиента StockPilot пока нет. Сайтом по-прежнему можно пользоваться в браузере.",
      noBuildBtn: "Открыть рынок",
      filterLabel: "Показать сборки для",
      filters: { all: "Все", windows: "Windows", linux: "Linux", macos: "macOS" },
      os: { windows: "Windows", linux: "Linux", macos: "macOS" },
      type: { gui: "Приложение с окнами", cli: "Консоль" },
      typeLong: { gui: "WinForms · окна, кнопки, формы", cli: "CLI · текст в терминале" },
      spec: { platform: "Платформа", interface: "Интерфейс", format: "Формат", arch: "Архитектура", file: "Файл" },
      download: "Скачать",
      soon: "Ещё не опубликовано",
      soonNote: "Этой сборки пока нет в релизе {tag}.",
      watch: "Следить за релизами на GitHub",
      installTitle: "Установка",
      reqTitle: "Требования",
      copy: "Копировать",
      copied: "Скопировано",
      builds: {
        "win-gui": {
          name: "StockPilot для Windows",
          summary: "Полноценный настольный клиент с графическим интерфейсом: вход, рынок и кошелёк в обычном окне.",
          req: ["Windows 10 или 11, 64-бит", "Мышь и клавиатура"],
          steps: [
            { t: "Скачайте ZIP-архив кнопкой выше." },
            { t: "Нажмите на архив правой кнопкой и выберите «Извлечь всё…». Не запускайте приложение прямо из ZIP." },
            { t: "Откройте распакованную папку и дважды щёлкните {exe}." }
          ],
          note: "Если Windows SmartScreen предупредит о неизвестном приложении, нажмите «Подробнее» и «Всё равно запустить» — но только если вы скачали файл с этой страницы."
        },
        "win-cli": {
          name: "StockPilot Console для Windows",
          summary: "Тот же клиент в виде текстового интерфейса. Запускается в PowerShell или командной строке, не требует рабочего стола и почти не нагружает систему.",
          req: ["Windows 10 или 11, 64-бит", "PowerShell или командная строка"],
          steps: [
            { t: "Скачайте ZIP-архив кнопкой выше." },
            { t: "Распакуйте его в любую папку, например C:\\StockPilot." },
            { t: "Откройте терминал в этой папке и запустите приложение:", c: ".\\{exe}" }
          ],
          note: "Запускайте из терминала. Двойной щелчок откроет окно, которое сразу закроется."
        },
        "win-arm64": {
          name: "StockPilot Console для Windows (ARM64)",
          summary: "Тот же клиент в виде текстового интерфейса. Запускается в PowerShell или командной строке, не требует рабочего стола и почти не нагружает систему.",
          req: ["Windows 11, 64-бит ARM", "PowerShell или командная строка"],
          steps: [
            { t: "Скачайте ZIP-архив кнопкой выше." },
            { t: "Распакуйте его в любую папку, например C:\\StockPilot." },
            { t: "Откройте терминал в этой папке и запустите приложение:", c: ".\\{exe}" }
          ],
          note: "Запускайте из терминала. Двойной щелчок откроет окно, которое сразу закроется."
        },
        "linux-cli": {
          name: "StockPilot Console для Linux (x64)",
          summary: "Терминальный клиент для Debian и Ubuntu на обычных 64-битных компьютерах с процессорами Intel и AMD. Работает в оболочке, в том числе по SSH, без графического интерфейса.",
          req: ["Debian, Ubuntu или совместимый дистрибутив", "64-бит Intel / AMD (amd64 / x86_64)", "Права sudo для установки"],
          steps: [
            { t: "Скачайте пакет .deb:", c: "wget {url}" },
            { t: "Установите его:", c: "sudo apt install ./{file}" },
            { t: "Запустите из любого терминала:", c: "{exe}" }
          ],
          note: "Не уверены, какой пакет для Linux нужен? Выполните uname -m: x86_64 — этот пакет, aarch64 — пакет ARM64. Удалить программу можно в любой момент: sudo apt remove console-stock-pilot"
        },
        "linux-arm64": {
          name: "StockPilot Console для Linux (ARM64)",
          summary: "Тот же терминальный клиент для 64-битных ARM-систем: ARM-серверов и облачных инстансов, виртуальных машин Linux на Mac с Apple Silicon и 64-битной Raspberry Pi OS.",
          req: ["Debian, Ubuntu или совместимый дистрибутив", "64-бит ARM (arm64 / aarch64)", "Права sudo для установки"],
          steps: [
            { t: "Скачайте пакет .deb:", c: "wget {url}" },
            { t: "Установите его:", c: "sudo apt install ./{file}" },
            { t: "Запустите из любого терминала:", c: "{exe}" }
          ],
          note: "Архитектуру можно проверить командой uname -m — она должна вывести aarch64. Удалить программу можно в любой момент: sudo apt remove console-stock-pilot"
        },
        "mac-cli": {
          name: "StockPilot Console для macOS",
          summary: "Консольный клиент для Mac с чипом Apple Silicon (M1 и новее). Работает в приложении «Терминал» и почти не нагружает систему.",
          req: ["macOS 12 Monterey или новее", "Mac с Apple Silicon (M1, M2, M3, M4 …)", "Приложение «Терминал»"],
          steps: [
            { t: "Скачайте ZIP-архив кнопкой выше и откройте его в Finder. В папке «Загрузки» появится папка osx-arm64." },
            { t: "Откройте «Терминал» и перейдите в эту папку:", c: "cd ~/Downloads/osx-arm64" },
            { t: "Снимите карантин, который macOS ставит на скачанные файлы, иначе программа не запустится:", c: "xattr -dr com.apple.quarantine {exe}" },
            { t: "Запустите программу:", c: "./{exe}" }
          ],
          note: "macOS блокирует неподписанные программы из интернета. Команда xattr снимает блокировку только с этого одного файла — выполняйте её только для файла, скачанного с этой страницы. Если появится «permission denied», один раз выполните chmod +x {exe}. Mac на процессорах Intel не поддерживаются."
        }
      },
      compareTitle: "Какую версию выбрать?",
      compareLead: "Оба интерфейса — один и тот же продукт. Отличается только способ работы.",
      compare: {
        head: ["", "Приложение с окнами (WinForms)", "Консоль (CLI)"],
        rows: [
          ["Как выглядит", "Окна, кнопки, формы", "Текст в терминале"],
          ["Управление", "Мышь и клавиатура", "Только клавиатура"],
          ["Доступно для", "Windows", "Windows, Linux (x64, ARM64) и macOS (Apple Silicon)"],
          ["Работает на сервере / по SSH", "Нет", "Да"],
          ["Выбирайте, если", "каждый день работаете за Windows-ПК", "любите терминал или используете Linux или Mac"]
        ]
      },
      verifyTitle: "Проверьте файл после скачивания",
      verifyLead: "Выведите контрольную сумму SHA-256 файла и сравните её со значением в описании релиза на GitHub.",
      verifyWin: "Windows (PowerShell)",
      verifyLinux: "Linux",
      verifyMac: "macOS",
      faqTitle: "Вопросы",
      faq: [
        ["Какой пакет для Linux нужен: amd64 или arm64?", "Выполните в терминале uname -m. x86_64 — пакет amd64, aarch64 — пакет arm64. Пакет arm64 подходит для ARM-серверов, виртуальных машин Linux на Apple Silicon и 64-битной Raspberry Pi OS."],
        ["Работает ли на Mac с процессором Intel?", "Пока нет. Сборка для macOS сделана только для Apple Silicon (M1 и новее)."],
        ["macOS пишет о неизвестном разработчике или не открывает файл.", "Откройте «Терминал» в распакованной папке и выполните xattr -dr com.apple.quarantine ConsoleStockPilot, затем запустите программу командой ./ConsoleStockPilot. Пошаговая инструкция есть в карточке macOS выше."],
        ["У меня Fedora, Arch или другой дистрибутив.", "Сейчас публикуются только пакеты .deb для систем на базе Debian (amd64 и arm64). Других форматов в этом релизе нет."],
        ["Нужен ли аккаунт?", "В настольном клиенте есть окно входа и регистрации, поэтому аккаунт понадобится. Сайт работает без него."],
        ["Куда сообщить о проблеме?", "Создайте issue на странице проекта в GitHub и укажите операционную систему и номер версии."]
      ],
      footer: "Загрузки клиента StockPilot · Официальный релиз GitHub",
      back: "На главную ↑",
      noscript: "Включите JavaScript, чтобы увидеть все сборки, или скачайте Linux-пакет напрямую:"
    }
  };

  // ---------------------------------------------------
  // Помощники
  // ---------------------------------------------------
  const root = document.getElementById("dlApp");

  if (!root) return;

  const lang = TEXT[root.dataset.lang] ? root.dataset.lang : "en";
  const t = TEXT[lang];
  const marketHref = "index.html#market";

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function fill(str, b) {
    return str
      .replace(/\{url\}/g, FILE_BASE + b.file)
      .replace(/\{file\}/g, b.file)
      .replace(/\{exe\}/g, b.exe)
      .replace(/\{tag\}/g, TAG);
  }

  function detectOS() {
    const uaData = navigator.userAgentData;
    const platform = (uaData && uaData.platform) || navigator.platform || "";
    const s = (platform + " " + (navigator.userAgent || "")).toLowerCase();

    if (/android|iphone|ipad|ipod/.test(s)) return "mobile";
    if (/windows|win32|win64/.test(s)) return "windows";
    if (/macintosh|macos|mac os|macintel/.test(s)) return "mac";
    if (/linux|x11|cros/.test(s)) return "linux";

    return "unknown";
  }

  const userOS = detectOS();
  // Linux: по User-Agent пробуем отличить ARM от x86_64. macOS: сборка только для Apple Silicon.
  const isArm = /aarch64|arm64|armv8/.test((navigator.userAgent || "").toLowerCase());
  const recommendedId =
    userOS === "windows" ? "win-gui" :
    userOS === "linux" ? (isArm ? "linux-arm64" : "linux-cli") :
    userOS === "mac" ? "mac-cli" : null;

  const ICONS = {
    gui: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
    cli: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 10 3 2.5L7 15M12.5 15H17"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/></svg>'
  };

  // Иконки систем — контурные, в стиле сайта (рисуются через currentColor).
  const OS_PATHS = {
    windows: '<path d="M3 5.6 10.6 4.5v7H3z"/><path d="M12.4 4.2 21 3v8.5h-8.6z"/><path d="M3 12.5h7.6v7L3 18.4z"/><path d="M12.4 12.5H21V21l-8.6-1.2z"/>',
    linux: '<path d="M12 2.8c-2 0-3.1 1.6-3.1 3.9 0 1.5-.4 2.4-1.3 3.7-1.2 1.7-1.9 3.6-1.5 5.5.2 1 .7 1.6 1.4 2.1-.3.7-1 1.2-2 1.5.8 1.2 2.8 1.6 4.3.6.6-.4 1.1-.5 2.2-.5s1.6.1 2.2.5c1.5 1 3.5.6 4.3-.6-1-.3-1.7-.8-2-1.5.7-.5 1.2-1.1 1.4-2.1.4-1.9-.3-3.8-1.5-5.5-.9-1.3-1.3-2.2-1.3-3.7 0-2.3-1.1-3.9-3.1-3.9z"/><path d="M9.6 13.6c0-1.7.9-2.9 2.4-2.9s2.4 1.2 2.4 2.9-1 3.2-2.4 3.2-2.4-1.5-2.4-3.2z"/><path d="M10.9 7.9h2.2L12 9z"/><path d="M10.6 5.9v.1M13.4 5.9v.1"/>',
    macos: '<path d="M12 7.6c-1.3-1.4-3.7-1.7-5.2.1-1.7 2-1.2 5.8.7 8.5 1 1.4 1.9 2.3 2.9 2.3.8 0 1.3-.5 2.3-.5s1.4.5 2.3.5c1 0 2-1 3-2.4.6-.9 1-1.6 1.2-2.2-2.4-.9-2.8-4.4-.4-5.7-1-1.3-2.7-1.7-3.9-1.1-.6.3-1.1.6-1.9.5z"/><path d="M12.2 7.2c-.1-1.7.9-3.1 2.6-3.7"/>',
    all: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'
  };

  function osIcon(key, size) {
    return (
      '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      OS_PATHS[key] + "</svg>"
    );
  }

  // ---------------------------------------------------
  // Рендер
  // ---------------------------------------------------
  function actionHTML(b, primary) {
    if (b.available) {
      return (
        '<a class="button button-primary dl-btn" href="' + esc(FILE_BASE + b.file) + '" download>' +
        ICONS.down + "<span>" + esc(t.download) + " " + esc(b.format) + "</span></a>"
      );
    }

    return (
      '<button class="button dl-btn dl-btn-off" type="button" disabled>' + esc(t.soon) + "</button>" +
      '<a class="dl-link" href="' + esc(ALL_RELEASES_URL) + '" target="_blank" rel="noopener noreferrer">' + esc(t.watch) + " ↗</a>"
    );
  }

  function specsHTML(b) {
    const row = (k, v) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>";

    return (
      '<dl class="dl-specs">' +
      row(t.spec.platform, t.os[b.os]) +
      row(t.spec.interface, t.type[b.type]) +
      row(t.spec.format, b.format) +
      row(t.spec.arch, b.arch) +
      "</dl>"
    );
  }

  function stepsHTML(b) {
    const c = t.builds[b.id];

    const steps = c.steps
      .map((s) => {
        const code = s.c
          ? '<div class="dl-code"><code>' + esc(fill(s.c, b)) + '</code><button type="button" class="dl-copy" data-copy="' + esc(fill(s.c, b)) + '">' + esc(t.copy) + "</button></div>"
          : "";

        return "<li><span>" + esc(fill(s.t, b)) + "</span>" + code + "</li>";
      })
      .join("");

    return (
      '<details class="dl-details"><summary>' + esc(t.installTitle) + "</summary>" +
      '<ol class="dl-steps">' + steps + "</ol>" +
      '<p class="dl-note">' + esc(c.note) + "</p>" +
      '<h4>' + esc(t.reqTitle) + '</h4><ul class="dl-req">' + c.req.map((r) => "<li>" + esc(r) + "</li>").join("") + "</ul>" +
      "</details>"
    );
  }

  function cardHTML(b) {
    const c = t.builds[b.id];
    const isRec = b.id === recommendedId;

    return (
      '<article class="dl-card' + (isRec ? " is-recommended" : "") + (b.available ? "" : " is-soon") + '" data-os="' + b.os + '">' +
      '<div class="dl-card-top"><span class="dl-icon">' + osIcon(b.os, 26) + "</span>" +
      '<span class="dl-tags"><span class="dl-tag dl-tag-' + b.type + '">' + ICONS[b.type].replace(/width="22" height="22"/, 'width="13" height="13"') + esc(t.type[b.type]) + "</span>" +
      (isRec ? '<span class="dl-tag dl-tag-rec">' + esc(t.recBadge) + "</span>" : "") + "</span></div>" +
      "<h3>" + esc(c.name) + "</h3>" +
      '<p class="dl-sub">' + esc(t.typeLong[b.type]) + "</p>" +
      '<p class="dl-summary">' + esc(c.summary) + "</p>" +
      specsHTML(b) +
      '<div class="dl-actions">' + actionHTML(b) + "</div>" +
      '<p class="dl-file">' + esc(t.spec.file) + ": <code>" + esc(b.file) + "</code></p>" +
      stepsHTML(b) +
      "</article>"
    );
  }

  function recommendHTML() {
    const name = t.detected[userOS] || t.detected.unknown;

    if (!recommendedId) {
      return (
        '<div class="dl-rec dl-rec-none"><div><strong>' + esc(t.noBuild.replace("{os}", name)) + "</strong></div>" +
        '<a class="button button-secondary" href="' + marketHref + '">' + esc(t.noBuildBtn) + "</a></div>"
      );
    }

    const b = BUILDS.find((x) => x.id === recommendedId);
    const c = t.builds[b.id];

    return (
      '<div class="dl-rec"><div class="dl-rec-main"><span class="dl-rec-icon">' + osIcon(b.os, 32) + '</span><div class="dl-rec-text"><span class="dl-rec-label">' + esc(t.recommended) + " " + esc(name) + "</span>" +
      "<strong>" + esc(c.name) + "</strong><span>" + esc(t.typeLong[b.type]) + " · " + esc(b.format) + " · v" + VERSION + "</span></div></div>" +
      '<div class="dl-actions">' + actionHTML(b, true) + "</div></div>"
    );
  }

  function compareHTML() {
    const k = t.compare;

    return (
      '<section class="dl-section"><div class="container"><h2>' + esc(t.compareTitle) + '</h2><p class="dl-section-lead">' + esc(t.compareLead) + "</p>" +
      '<div class="dl-table-wrap"><table class="dl-table"><thead><tr>' + k.head.map((h) => "<th scope=\"col\">" + esc(h) + "</th>").join("") + "</tr></thead><tbody>" +
      k.rows.map((r) => "<tr><th scope=\"row\">" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>").join("") +
      "</tbody></table></div></div></section>"
    );
  }

  function verifyHTML() {
    const code = (c) => '<div class="dl-code"><code>' + esc(c) + '</code><button type="button" class="dl-copy" data-copy="' + esc(c) + '">' + esc(t.copy) + "</button></div>";
    const file = (id) => BUILDS.find((x) => x.id === id).file;

    return (
      '<section class="dl-section"><div class="container dl-split"><div><h2>' + esc(t.verifyTitle) + '</h2><p class="dl-section-lead">' + esc(t.verifyLead) + "</p></div>" +
      '<div class="dl-verify"><span>' + esc(t.verifyWin) + "</span>" + code("Get-FileHash .\\" + file("win-cli") + " -Algorithm SHA256") +
      "<span>" + esc(t.verifyLinux) + "</span>" + code("sha256sum console-stock-pilot_" + VERSION + "_*.deb") +
      "<span>" + esc(t.verifyMac) + "</span>" + code("shasum -a 256 " + file("mac-cli")) + "</div></div></section>"
    );
  }

  function faqHTML() {
    return (
      '<section class="dl-section"><div class="container"><h2>' + esc(t.faqTitle) + '</h2><div class="dl-faq">' +
      t.faq.map((q) => "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join("") +
      "</div></div></section>"
    );
  }

  function render() {
    const filters = ["all", "windows", "linux", "macos"]
      .map((f) => '<button type="button" class="dl-filter" data-filter="' + f + '" aria-pressed="' + (f === "all") + '">' + osIcon(f, 15) + "<span>" + esc(t.filters[f]) + "</span></button>")
      .join("");

    root.innerHTML =
      '<section class="dl-hero"><div class="container">' +
      '<div class="dl-meta"><span class="dl-version">' + esc(t.version) + " " + VERSION + "</span>" +
      '<a href="' + RELEASE_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.notes) + " ↗</a>" +
      '<a href="' + ALL_RELEASES_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.all) + " ↗</a></div>" +
      "<h1>" + esc(t.title) + '</h1><p class="download-lead">' + esc(t.lead) + "</p>" +
      recommendHTML() +
      "</div></section>" +
      '<section class="dl-builds"><div class="container">' +
      '<div class="dl-filters" role="group" aria-label="' + esc(t.filterLabel) + '">' + filters + "</div>" +
      '<div class="dl-grid">' + BUILDS.map(cardHTML).join("") + "</div></div></section>" +
      compareHTML() + verifyHTML() + faqHTML();

    // Открываем инструкцию у рекомендованной карточки.
    const rec = root.querySelector(".dl-card.is-recommended .dl-details");

    if (rec) rec.open = true;
  }

  render();

  // ---------------------------------------------------
  // События
  // ---------------------------------------------------
  root.addEventListener("click", (e) => {
    const filter = e.target.closest(".dl-filter");

    if (filter) {
      const value = filter.dataset.filter;

      root.querySelectorAll(".dl-filter").forEach((b) => b.setAttribute("aria-pressed", String(b === filter)));
      root.querySelectorAll(".dl-card").forEach((card) => {
        card.hidden = value !== "all" && card.dataset.os !== value;
      });

      return;
    }

    const copy = e.target.closest(".dl-copy");

    if (copy) {
      const text = copy.dataset.copy;
      const done = () => {
        copy.textContent = t.copied;
        copy.classList.add("is-done");
        setTimeout(() => {
          copy.textContent = t.copy;
          copy.classList.remove("is-done");
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, () => {});
      }
    }
  });
})();
