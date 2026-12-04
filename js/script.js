
"use strict";

const passwordOutput = document.getElementById("password-output");
const passwordLength = document.getElementById("password-length");
const lengthValue = document.getElementById("length-value");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateButton = document.getElementById("generate-button");
const copyButton = document.getElementById("copy-button");
const statusMessage = document.getElementById("status-message");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const characterGroups = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%&*?_-+="
};

function randomInteger(max) {
    const cryptoAPI = window.crypto;

    if (!cryptoAPI || typeof cryptoAPI.getRandomValues !== "function") {
        throw new Error("Recurso de geração segura indisponível.");
    }

    const range = 0x100000000;
    const limit = Math.floor(range / max) * max;
    const randomValues = new Uint32Array(1);

    let value;

    do {
        cryptoAPI.getRandomValues(randomValues);
        value = randomValues[0];
    } while (value >= limit);

    return value % max;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = randomInteger(i + 1);

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function getSelectedGroups() {
    const selected = [];

    if (uppercase.checked) {
        selected.push(characterGroups.uppercase);
    }

    if (lowercase.checked) {
        selected.push(characterGroups.lowercase);
    }

    if (numbers.checked) {
        selected.push(characterGroups.numbers);
    }

    if (symbols.checked) {
        selected.push(characterGroups.symbols);
    }

    return selected;
}

function generatePassword() {
    const selectedGroups = getSelectedGroups();
    const length = Number(passwordLength.value);

    if (selectedGroups.length === 0) {
        passwordOutput.value = "";
        copyButton.disabled = true;

        showMessage("Selecione pelo menos um tipo de caractere.", true);
        return;
    }

    if (length < selectedGroups.length) {
        passwordOutput.value = "";
        copyButton.disabled = true;

        showMessage(
            "Aumente o tamanho da senha para incluir todos os tipos selecionados.",
            true
        );
        return;
    }

    try {
        const allCharacters = selectedGroups.join("");
        const passwordCharacters = [];

        // Garante pelo menos um caractere de cada grupo selecionado.
        selectedGroups.forEach((group) => {
            passwordCharacters.push(
                group[randomInteger(group.length)]
            );
        });

        // Completa a senha até atingir o tamanho escolhido.
        while (passwordCharacters.length < length) {
            passwordCharacters.push(
                allCharacters[randomInteger(allCharacters.length)]
            );
        }

        // Mistura os caracteres para evitar posições previsíveis.
        shuffleArray(passwordCharacters);

        passwordOutput.value = passwordCharacters.join("");
        copyButton.disabled = false;

        showMessage("Nova senha gerada com sucesso.");
    } catch (error) {
        passwordOutput.value = "";
        copyButton.disabled = true;

        showMessage(
            "Não foi possível gerar uma senha segura neste navegador.",
            true
        );
    }
}

function showMessage(message, isError = false) {
    statusMessage.textContent = message;
    statusMessage.classList.toggle("error", isError);
}

async function copyPassword() {
    const password = passwordOutput.value;

    if (!password) {
        showMessage("Gere uma senha antes de copiar.", true);
        return;
    }

    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(password);
        } else {
            copyWithFallback(password);
        }

        showMessage("Senha copiada para a área de transferência.");
    } catch (error) {
        try {
            copyWithFallback(password);
            showMessage("Senha copiada para a área de transferência.");
        } catch (fallbackError) {
            showMessage("Não foi possível copiar a senha.", true);
        }
    }
}

function copyWithFallback(text) {
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);

    temporaryInput.select();
    temporaryInput.setSelectionRange(0, temporaryInput.value.length);

    const copied = document.execCommand("copy");

    temporaryInput.remove();

    if (!copied) {
        throw new Error("Falha ao copiar.");
    }
}

function updateLength() {
    lengthValue.textContent = passwordLength.value;
}

function updateThemeInterface(isLight) {
    themeIcon.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Ativar tema escuro" : "Ativar tema claro"
    );

    themeToggle.setAttribute("aria-pressed", String(isLight));

    if (themeColorMeta) {
        themeColorMeta.setAttribute(
            "content",
            isLight ? "#f5f7f8" : "#0b1014"
        );
    }
}

function toggleTheme() {
    const isLight = document.documentElement.dataset.theme !== "light";

    if (isLight) {
        document.documentElement.dataset.theme = "light";
    } else {
        delete document.documentElement.dataset.theme;
    }

    updateThemeInterface(isLight);
}

passwordLength.addEventListener("input", updateLength);
generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);
themeToggle.addEventListener("click", toggleTheme);

// Configuração inicial.
updateLength();
generatePassword();

updateThemeInterface(
    document.documentElement.dataset.theme === "light"
);
