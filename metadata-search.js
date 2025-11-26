(function () {
    if (document.getElementById("sf-meta-search-box")) return;

    const box = document.createElement("div");
    box.id = "sf-meta-search-box";
    box.innerHTML = `
      <input id="sf-meta-input" placeholder="Search metadata (Object, Field, Flow...)" style="width:100%; padding:10px; border-radius:6px; border:1px solid #ccc;">
      <div id="sf-meta-results" style="margin-top:10px; max-height:200px; overflow:auto;"></div>
    `;
    document.body.appendChild(box);

    const input = box.querySelector("#sf-meta-input");
    const results = box.querySelector("#sf-meta-results");

    input.addEventListener("input", () => {
        const q = input.value.toLowerCase();
        results.innerHTML = "";
        if (q.length < 2) return;

        document.querySelectorAll("*").forEach(el => {
            if (el.innerText && el.innerText.toLowerCase().includes(q)) {
                const item = document.createElement("div");
                item.innerText = el.innerText.substring(0, 100);
                item.style.padding = "5px";
                item.style.borderBottom = "1px solid #eee";
                results.appendChild(item);
            }
        });
    });
})();
