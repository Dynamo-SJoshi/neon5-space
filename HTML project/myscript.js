/**
 * Task C: Write "Hello World" using external javascript
 */

// Targeting the specific element in the HTML and set its content
const externalContainer = document.getElementById('external-output');

if (externalContainer) {
    externalContainer.textContent = "Hello World (loaded from myscript.js)";
} else {

    console.log("Hello World from external script");
}