
const params = new URLSearchParams(window.location.search);

const text = params.get("text");
const pubg = params.get("pubg");

const message = document.getElementById("message");

if (pubg) {

    message.innerText = "🎮 PUBG PLAYER\n\nUID : " + pubg;

}
else if (text !== null && text !== "") {

    message.innerText = text;

}
else {

    message.innerText = "Welcome To MZ VEER";

}


// COPY TEXT FUNCTION

async function copyText() {

    const textToCopy = message.innerText;

    try {

        await navigator.clipboard.writeText(textToCopy);

        alert("Copied Successfully!");

    }
    catch (error) {

        const textarea = document.createElement("textarea");

        textarea.value = textToCopy;

        document.body.appendChild(textarea);

        textarea.select();

        document.execCommand("copy");

        textarea.remove();

        alert("Copied Successfully!");

    }

}
