// Extract record ID from URL
function getRecordId() {
    const match = window.location.href.match(/\/([a-zA-Z0-9]{15,18})/);
    return match ? match[1] : null;
}

// Copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
}

// Get Salesforce base URL
function getBaseUrl() {
    return window.location.origin;
}
