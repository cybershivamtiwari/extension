(function() {
    // Avoid duplicates
    if (document.getElementById("sf-tools-button")) return;

    // Floating tools button
    const btn = document.createElement("div");
    btn.id = "sf-tools-button";
    btn.innerText = "⚙️ Tools";
    document.body.appendChild(btn);

    btn.onclick = () => chrome.runtime.sendMessage({ openPopup: true });

    // Feature 1: Copy Record ID button on record pages
    setInterval(() => {
        if (!document.getElementById("copy-record-id")) {
            const id = getRecordId();
            if (id) {
                const el = document.createElement("button");
                el.id = "copy-record-id";
                el.innerText = "Copy Record ID";
                el.style.position = "fixed";
                el.style.top = "80px";
                el.style.right = "20px";
                el.style.zIndex = "99999";
                el.onclick = () => navigator.clipboard.writeText(id);
                document.body.appendChild(el);
            }
        }
    }, 2000);

    // Feature 2: Show field API names inside object manager
    const observeFields = () => {
        document.querySelectorAll("[data-label][data-field]").forEach(field => {
            if (!field.querySelector(".sf-api-name")) {
                const api = field.getAttribute("data-field");
                const badge = document.createElement("span");
                badge.className = "sf-api-name";
                badge.innerText = api;
                field.appendChild(badge);
            }
        });
    };

    const obs = new MutationObserver(observeFields);
    obs.observe(document.body, { childList: true, subtree: true });

    // Feature 3: Auto-expand Setup Menu
    const autoExpand = () => {
        const items = document.querySelectorAll(".setupTree .button");
        items.forEach(el => el.click());
    };

    setTimeout(autoExpand, 3000);

})();
