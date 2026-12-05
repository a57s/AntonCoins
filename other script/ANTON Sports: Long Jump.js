// Open https://anton.app/en_us/games > ANTON Sports: Long Jump > Start > Keep clicking until the character appears on screen (no pop-ups - Standing still).
console.log("[Space Emulator] Started!");

const interval = setInterval(() => {
    document.dispatchEvent(new KeyboardEvent("keydown", {
        key: " ",
        code: "Space",
        keyCode: 32,
        which: 32,
        bubbles: true
    }));

    document.dispatchEvent(new KeyboardEvent("keyup", {
        key: " ",
        code: "Space",
        keyCode: 32,
        which: 32,
        bubbles: true
    }));
}, 1);

setTimeout(() => {
    clearInterval(interval);
    console.log("[Space Emulator] Stopped after 3.1 seconds!");

    setTimeout(() => {
        document.dispatchEvent(new KeyboardEvent("keydown", {
            key: " ",
            code: "Space",
            keyCode: 32,
            which: 32,
            bubbles: true
        }));

        document.dispatchEvent(new KeyboardEvent("keyup", {
            key: " ",
            code: "Space",
            keyCode: 32,
            which: 32,
            bubbles: true
        }));

        console.log("[Space Emulator] Final space press executed!");
    }, 325);

}, 3100);
