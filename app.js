document.getElementById("add-entry").addEventListener("click", addEntry);
document.getElementById("voice-entry").addEventListener("click", startVoiceInput);

let entries = [];

function addEntry() {
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const source = document.getElementById("source").value;

    if (amount && category && source) {
        entries.push({ amount, category, source });
        updateEntryList();
        clearInputs();
    }
}

function updateEntryList() {
    const entryList = document.getElementById("entry-list");
    entryList.innerHTML = "";

    entries.forEach(entry => {
        const div = document.createElement("div");
        div.classList.add("entry");

        div.innerHTML = `
            <span>${entry.amount} - ${entry.category} (${entry.source})</span>
        `;

        entryList.appendChild(div);
    });
}

function clearInputs() {
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("source").value = "";
}

// Función para entrada por voz
function startVoiceInput() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.lang = "es-CL";
    recognition.start();

    recognition.onresult = function(event) {
        const speech = event.results[0][0].transcript;
        const [amount, category, source] = speech.split(",").map(item => item.trim());

        if (amount && category && source) {
            entries.push({ amount, category, source });
            updateEntryList();
        }
    };

    recognition.onerror = function(event) {
        console.error("Error en el reconocimiento de voz: ", event.error);
    };
}