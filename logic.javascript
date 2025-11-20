/ script.js

// Function to open specific tab and show its content
function opentab(tabname) {
    // Get all tab links and contents by their class names
    var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");

    // Loop through all tab links and remove 'active-link' class
    for (var tablink of tablinks) {
        tablink.classList.remove("active-link");
    }

    // Loop through all tab contents and remove 'active-tab' class
    for (var tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    // Add 'active-link' class to the clicked tab
    event.currentTarget.classList.add("active-link");

    // Add 'active-tab' class to the content corresponding to the clicked tab
    document.getElementById(tabname).classList.add("active-tab");
}