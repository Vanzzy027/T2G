// DOM Demo JavaScript - Interactive Examples
// This file demonstrates various DOM manipulation techniques

console.log("DOM Demo Script Loaded!");
console.log("Open Developer Tools to see console messages for each demo.");

// Demo 1: Text Content Manipulation
function changeText() {
    const textElement = document.getElementById('demo-text');
    const messages = [
        "Text changed using DOM manipulation!",
        "The DOM allows dynamic content updates!",
        "This is the power of JavaScript + DOM!",
        "Welcome to interactive web development!"
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    textElement.textContent = randomMessage;

    console.log("Changed text to:", randomMessage);
}

function resetText() {
    const textElement = document.getElementById('demo-text');
    textElement.textContent = "This is the original text.";
    console.log("Text reset to original");
}

// Demo 2: Style Manipulation
function changeColor() {
    const colorBox = document.getElementById('color-box');
    const colors = ['#4a4342ff', '#52bca5ff', '#484d4aff', '#938d96ff', '#34495e', '#e67e22'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    colorBox.style.backgroundColor = randomColor;
    console.log("Changed color to:", randomColor);
}

function changeSize() {
    const colorBox = document.getElementById('color-box');
    const currentWidth = parseInt(colorBox.style.width) || 100;
    const newWidth = currentWidth === 100 ? 200 : 100;
    const newHeight = newWidth;

    colorBox.style.width = newWidth + 'px';
    colorBox.style.height = newHeight + 'px';
    console.log("Changed size to:", newWidth + "x" + newHeight);
}

function resetBox() {
    const colorBox = document.getElementById('color-box');
    colorBox.style.backgroundColor = '#3498db';
    colorBox.style.width = '100px';
    colorBox.style.height = '100px';
    console.log("Box reset to original state");
}

// Demo 3: Element Creation and Removal
let elementCounter = 0;

function createElement() {
    const container = document.getElementById('dynamic-container');
    elementCounter++;

    // Create new element
    const newElement = document.createElement('div');
    newElement.className = 'task-item';
    newElement.innerHTML = `
        <span>Dynamic Element #${elementCounter}</span>
        <small>Created: ${new Date().toLocaleTimeString()}</small>
    `;

    // Add to container
    container.appendChild(newElement);
    console.log("Created element #" + elementCounter);
}

function removeElement() {
    const container = document.getElementById('dynamic-container');
    const elements = container.querySelectorAll('.task-item');

    if (elements.length > 0) {
        const lastElement = elements[elements.length - 1];
        container.removeChild(lastElement);
        console.log("Removed last element");
    } else {
        console.log("No elements to remove");
    }
}

function clearAll() {
    const container = document.getElementById('dynamic-container');
    const elements = container.querySelectorAll('.task-item');

    elements.forEach(element => {
        container.removeChild(element);
    });

    // Reset counter and add placeholder
    elementCounter = 0;
    container.innerHTML = '<p>Elements will appear here...</p>';
    console.log("Cleared all elements");
}

// Demo 4: Attribute Manipulation
function changeImage() {
    const image = document.getElementById('demo-image');
    const images = [
        'https://via.placeholder.com/200x100/e74c3c/ffffff?text=Red+Image',
        'https://via.placeholder.com/200x100/27ae60/ffffff?text=Green+Image',
        'https://via.placeholder.com/200x100/f39c12/ffffff?text=Orange+Image',
        'https://via.placeholder.com/200x100/9b59b6/ffffff?text=Purple+Image'
    ];

    const randomImage = images[Math.floor(Math.random() * images.length)];
    image.src = randomImage;
    image.alt = "Changed demo image";
    console.log("Changed image source to:", randomImage);
}

function addBorder() {
    const image = document.getElementById('demo-image');
    image.style.border = '5px solid #3498db';
    image.style.borderRadius = '10px';
    console.log("Added border to image");
}

function removeBorder() {
    const image = document.getElementById('demo-image');
    image.style.border = 'none';
    image.style.borderRadius = '0';
    console.log("Removed border from image");
}

// Demo 5: Class Manipulation
function toggleHighlight() {
    const textElement = document.getElementById('highlight-text');
    textElement.classList.toggle('highlight');

    const isHighlighted = textElement.classList.contains('highlight');
    console.log("Highlight toggled:", isHighlighted ? "ON" : "OFF");
}

function addClass() {
    const textElement = document.getElementById('highlight-text');
    textElement.classList.add('highlight');
    console.log("Added highlight class");
}

function removeClass() {
    const textElement = document.getElementById('highlight-text');
    textElement.classList.remove('highlight');
    console.log("Removed highlight class");
}

// Demo 6: Form Interaction
function showInput() {
    const inputElement = document.getElementById('user-input');
    const displayElement = document.getElementById('input-display');
    const inputValue = inputElement.value;

    if (inputValue.trim() === '') {
        displayElement.textContent = "Please enter some text first!";
        displayElement.style.color = "red";
    } else {
        displayElement.textContent = `You entered: "${inputValue}"`;
        displayElement.style.color = "green";
    }

    console.log("Input value:", inputValue);
}

function clearInput() {
    const inputElement = document.getElementById('user-input');
    const displayElement = document.getElementById('input-display');

    inputElement.value = '';
    displayElement.textContent = 'Input will appear here...';
    displayElement.style.color = 'black';
    console.log("Input cleared");
}

// Demo 7: Show/Hide Elements
function toggleVisibility() {
    const content = document.getElementById('toggle-content');
    content.classList.toggle('hidden');

    const isHidden = content.classList.contains('hidden');
    console.log("Content visibility:", isHidden ? "HIDDEN" : "VISIBLE");
}

// Demo 8: Interactive To-Do List
let taskCounter = 0;

function addTask() {
    const input = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    taskCounter++;

    // Create task element
    const taskElement = document.createElement('div');
    taskElement.className = 'task-item';
    taskElement.innerHTML = `
        <span>${taskText}</span>
        <button onclick="removeTask(this)" style="background: #e74c3c; padding: 5px 10px;">Delete</button>
    `;

    // Add to list
    todoList.appendChild(taskElement);

    // Clear input
    input.value = '';

    console.log("Added task:", taskText);
}

function removeTask(button) {
    const taskElement = button.parentElement;
    const taskText = taskElement.querySelector('span').textContent;
    taskElement.remove();
    console.log("Removed task:", taskText);
}

// Demo 9: DOM Tree Information
function showDOMInfo() {
    const infoDiv = document.getElementById('dom-info');

    // Gather DOM information
    const totalElements = document.querySelectorAll('*').length;
    const totalButtons = document.querySelectorAll('button').length;
    const totalDivs = document.querySelectorAll('div').length;
    const totalParagraphs = document.querySelectorAll('p').length;
    const bodyChildren = document.body.children.length;

    // Create info display
    infoDiv.innerHTML = `
        <h3>Current DOM Statistics:</h3>
        <ul>
            <li><strong>Total Elements:</strong> ${totalElements}</li>
            <li><strong>Buttons:</strong> ${totalButtons}</li>
            <li><strong>Divs:</strong> ${totalDivs}</li>
            <li><strong>Paragraphs:</strong> ${totalParagraphs}</li>
            <li><strong>Body Children:</strong> ${bodyChildren}</li>
            <li><strong>Document Title:</strong> "${document.title}"</li>
            <li><strong>URL:</strong> ${window.location.href}</li>
        </ul>
        <p><em>This information is gathered using DOM queries!</em></p>
    `;

    console.log("DOM Info displayed");
    console.log("Total elements in document:", totalElements);
}

// Event Listeners for better interaction
document.addEventListener('DOMContentLoaded', function () {
    console.log("DOM fully loaded and parsed!");

    // Add enter key support for inputs
    const todoInput = document.getElementById('todo-input');
    const userInput = document.getElementById('user-input');

    todoInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    userInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            showInput();
        }
    });

    // Real-time input display
    userInput.addEventListener('input', function () {
        const displayElement = document.getElementById('input-display');
        const value = this.value;

        if (value.trim() === '') {
            displayElement.textContent = 'Input will appear here...';
            displayElement.style.color = 'black';
        } else {
            displayElement.textContent = `Current input: "${value}"`;
            displayElement.style.color = 'blue';
        }
    });

    console.log("Event listeners added for enhanced interaction!");
});

// Utility function to demonstrate DOM traversal
function exploreDOM() {
    console.log("=== DOM Exploration ===");
    console.log("Document type:", document.doctype);
    console.log("HTML element:", document.documentElement);
    console.log("Head element:", document.head);
    console.log("Body element:", document.body);
    console.log("First child of body:", document.body.firstElementChild);
    console.log("Last child of body:", document.body.lastElementChild);
    console.log("Total child nodes in body:", document.body.childElementCount);
}