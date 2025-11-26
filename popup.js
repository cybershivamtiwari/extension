const openSetup = path => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        const base = new URL(tabs[0].url).origin;
        chrome.tabs.create({ url: base + path });
    });
};

document.getElementById("objects").onclick = () => openSetup("/lightning/setup/ObjectManager/home");
document.getElementById("flows").onclick = () => openSetup("/lightning/setup/Flows/home");
document.getElementById("profiles").onclick = () => openSetup("/lightning/setup/EnhancedProfiles/home");
document.getElementById("permsets").onclick = () => openSetup("/lightning/setup/PermSets/home");
document.getElementById("users").onclick = () => openSetup("/lightning/setup/ManageUsers/home");
document.getElementById("remoteSites").onclick = () => openSetup("/lightning/setup/SecurityRemoteProxy/home");
document.getElementById("sites").onclick = () => openSetup("/lightning/setup/CustomDomain/home");

document.getElementById("schema").onclick = () => alert("Schema Viewer coming soon");
document.getElementById("fieldApi").onclick = () => alert("Field API Names already enabled");
document.getElementById("metaSearch").onclick = () => alert("Use top-right metadata search box");
document.getElementById("copyId").onclick = () => alert("Use the Copy Record ID button on pages");
