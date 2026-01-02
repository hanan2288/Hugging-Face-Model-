function analyzeSentiment() {
    let text = document.getElementById("sentimentInput").value;

    fetch("http://127.0.0.1:5000/sentiment", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: text})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("sentimentResult").innerText = 
            "Result: " + JSON.stringify(data);
    });
}

function summarizeText() {
    let text = document.getElementById("summaryInput").value;

    fetch("http://127.0.0.1:5000/summarize", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: text})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("summaryResult").innerText = 
            "Summary: " + data[0].summary_text;
    });
}
