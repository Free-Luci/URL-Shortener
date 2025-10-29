let historyList = []; // Stores last 5 shortened URLs

function shortenURL() {
    const rawInput = document.getElementById("urlInput").value.trim();
    const errorDiv = document.getElementById("error");
    const outputDiv = document.getElementById("shortenedURL");

    if (!rawInput) return showError("⚠️ Please enter a URL.");

    const input = formatURL(rawInput);

    if (!isValidURL(input)) return showError("⚠️ Invalid URL. Please check and try again.");

    outputDiv.innerHTML = '<h3>Loading...</h3>';
    errorDiv.style.display = "none";

    fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(input)}`)
        .then(res => res.text())
        .then(shortUrl => {
            if (!shortUrl.startsWith("http")) throw new Error("TinyURL did not return a valid URL.");

            outputDiv.innerHTML = '';
            const shortData = {
                original_link: input,
                full_short_link: shortUrl
            };

            displayShortenedURL(shortData);
            updateHistory(shortData); // Track it
        })
        .catch(err => {
            console.error("TinyURL error:", err.message);
            showError("❌ TinyURL failed to shorten this link. Please try again.");
            outputDiv.innerHTML = '';
        });

    document.getElementById("urlInput").value = '';
}

function formatURL(url) {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        return "https://" + url;
    }
    return url;
}

function isValidURL(string) {
    const pattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
    return pattern.test(string);
}

function showError(msg) {
    const errorDiv = document.getElementById("error");
    errorDiv.innerHTML = msg;
    errorDiv.style.display = "block";
    setTimeout(() => {
        errorDiv.innerHTML = '';
        errorDiv.style.display = 'none';
    }, 3000);
}

function displayShortenedURL(shortURL) {
    const shortenedURLDiv = document.getElementById("shortenedURL");
    shortenedURLDiv.innerHTML = `
        ${showLink(shortURL.full_short_link)}
        <div class="social_links fade-in">
            <img src="https://cdn2.iconfinder.com/data/icons/social-media-2285/512/1_Facebook_colored_svg_copy-512.png"
                title="Share on Facebook"
                onclick="shareOnFacebook('${shortURL.original_link}')">
            <img src="https://cdn1.iconfinder.com/data/icons/logotypes/32/circle-twitter-512.png"
                title="Share on Twitter"
                onclick="shareOnTwitter('${shortURL.original_link}')">
            <img src="https://cdn1.iconfinder.com/data/icons/logotypes/32/square-linkedin-512.png"
                title="Share on LinkedIn"
                onclick="shareOnLinkedIn('${shortURL.original_link}')">
        </div>
    `;
}

function showLink(url) {
    return `
        <div class="url-div fade-in">
            <p class="url">${url}</p>
            <div class="icons">
                <img src="https://img.icons8.com/pastel-glyph/128/external-link--v1.png"
                     title="View in new tab"
                     onclick="openInNewTab('${url}')">
                <img src="http://clipground.com/images/copy-4.png"
                     title="Click to Copy"
                     onclick="copyToClipboard('${url}')">
            </div>
        </div>
    `;
}

function openInNewTab(url) {
    window.open(url, '_blank');
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => alert("Copied to clipboard!"))
        .catch(err => {
            console.error("Copy failed:", err);
            alert("Copy not supported on this browser.");
        });
}

function shareOnFacebook(url) {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
}

function shareOnTwitter(url) {
    window.open(`https://twitter.com/share?url=${encodeURIComponent(url)}`, '_blank');
}

function shareOnLinkedIn(url) {
    window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}`, '_blank');
}


function updateHistory(linkData) {
    
    historyList.unshift(linkData);
    if (historyList.length > 5) historyList.pop(); 

    const historyContainerId = "historyContainer";
    let container = document.getElementById(historyContainerId);

    if (!container) {
        container = document.createElement("div");
        container.id = historyContainerId;
        container.style.marginTop = "2rem";
        container.innerHTML = `<h3> Recently Shortened Links</h3>`;
        document.querySelector(".container").appendChild(container);
    }

    container.innerHTML = `<h3> Recently Shortened Links</h3>`;
    historyList.forEach((item, index) => {
        container.innerHTML += `
            <div class="url-div fade-in">
                <p class="url">${item.full_short_link}</p>
                <div class="icons">
                    <img src="https://img.icons8.com/pastel-glyph/128/external-link--v1.png"
                        title="View in new tab"
                        onclick="openInNewTab('${item.full_short_link}')">
                    <img src="http://clipground.com/images/copy-4.png"
                        title="Copy"
                        onclick="copyToClipboard('${item.full_short_link}')">
                </div>
            </div>
        `;
    });
}




