console.log("Bhasha Helper content loaded");

// Save selected text whenever user selects something
document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();

  if (selectedText.length > 0) {
    chrome.storage.local.set({ selectedText });
  }
});
