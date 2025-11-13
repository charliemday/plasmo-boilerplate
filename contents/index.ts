// Content script that runs on all pages
console.log("Content script loaded on:", window.location.href)

// Example: You can interact with the page DOM here
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM loaded, content script is active")

    // Add your content script logic here
    // For example, you could inject elements, modify the page, etc.
})

// You can also use React if needed by creating index.tsx instead
// and importing React components

