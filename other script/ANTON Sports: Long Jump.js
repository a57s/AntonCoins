// Open https://anton.app/en_us/games > ANTON Sports: Long Jump > Start > Keep clicking until the character appears on screen (no pop-ups - Standing still) > execute script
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
    }, 325);

}, 3100);
