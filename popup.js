document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get("selectedText", (data) => {
    const text = data.selectedText;

    if (!text) {
      document.getElementById("original").innerText =
        "Please select text on the page.";
      return;
    }

    document.getElementById("original").innerText = text;

    translateText(text, "hi", "hindi");
    translateText(text, "mr", "marathi");
  });
});

function translateText(text, targetLang, elementId) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    targetLang +
    "&dt=t&q=" +
    encodeURIComponent(text);

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const translated = data[0].map(item => item[0]).join("");
      document.getElementById(elementId).innerText = translated;
    })
    .catch(() => {
      document.getElementById(elementId).innerText = "Translation failed";
    });
}
