const translateBtn = document.getElementById("translateBtn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();
    const source = sourceLang.value;
    const target = targetLang.value;

    if (text === "") {
        alert("Please enter some text to translate!");
        return;
    }

    outputText.value = "Translating...";

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText;
    } 
    catch (error) {
        console.error(error);
        outputText.value = "Error: Please check your internet connection.";
    }
});
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");

// Copy Feature
copyBtn.addEventListener("click", () => {
    if (outputText.value === "") {
        alert("No text to copy!");
        return;
    }
    navigator.clipboard.writeText(outputText.value);
    alert("Translated text copied to clipboard!");
});

// Text to Speech Feature
speakBtn.addEventListener("click", () => {
    if (outputText.value === "") {
        alert("No text to speak!");
        return;
    }

    const speech = new SpeechSynthesisUtterance(outputText.value);
    speech.lang = targetLang.value;   // Speak in selected target language
    window.speechSynthesis.speak(speech);
});


