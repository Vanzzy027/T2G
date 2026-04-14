// Simple TypeScript DOM Demo
// This shows basic DOM manipulation with TypeScript types

console.log("🚀 Simple TypeScript DOM Demo Started!");

// ===================================================
// SIMPLE TYPE DEFINITIONS
// ===================================================

// Define what a task looks like
interface Task {
    id: number;
    text: string;
    completed: boolean;
}

// Define what a user looks like
interface User {
    name: string;
    age: number;
}

// ===================================================
// GLOBAL VARIABLES WITH TYPES
// ===================================================

let clickCount: number = 0;
let taskId: number = 0;
let tasks: Task[] = [];

// ===================================================
// SIMPLE DOM FUNCTIONS
// ===================================================

// 1. SELECTING ELEMENTS
function selectAndShowElements(): void {
    console.log("🔍 Selecting elements...");

    // Select by ID with type safety
    const textElement = document.getElementById('demo-text') as HTMLParagraphElement;
    const inputElement = document.getElementById('text-input') as HTMLInputElement;

    if (textElement && inputElement) {
        console.log("Found text element:", textElement.textContent);
        console.log("Found input element:", inputElement.placeholder);

        // Visual feedback
        textElement.style.border = "2px solid blue";
        setTimeout(() => {
            textElement.style.border = "none";
        }, 2000);
    }
}

// 2. CHANGING CONTENT
function changeText(): void {
    console.log("✏️ Changing text content...");

    const textElement = document.getElementById('demo-text') as HTMLParagraphElement;
    const inputElement = document.getElementById('text-input') as HTMLInputElement;

    if (textElement && inputElement) {
        const newText: string = inputElement.value.trim();

        if (newText === "") {
            textElement.textContent = "Please enter some text!";
            textElement.style.color = "red";
        } else {
            textElement.textContent = newText;
            textElement.style.color = "green";
            inputElement.value = ""; // Clear input
        }

        console.log("Text changed to:", newText);
    }
}

function addHtmlContent(): void {
    console.log("🏷️ Adding HTML content...");

    const textElement = document.getElementById('demo-text') as HTMLParagraphElement;

    if (textElement) {
        const htmlContent: string = `
            <strong>HTML Added!</strong><br>
            <em>Time: ${new Date().toLocaleTimeString()}</em>
        `;
        textElement.innerHTML = htmlContent;
        console.log("HTML content added");
    }
}

// 3. CHANGING STYLES
function changeColor(): void {
    console.log("🎨 Changing color...");

    const box = document.getElementById('shape-box') as HTMLDivElement;
    const colors: string[] = ['#3ce742ff', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'];

    if (box) {
        const randomColor: string = colors[Math.floor(Math.random() * colors.length)];
        box.style.backgroundColor = randomColor;
        console.log("Color changed to:", randomColor);
    }
}

function changeSize(): void {
    console.log("📏 Changing size...");

    const box = document.getElementById('shape-box') as HTMLDivElement;

    if (box) {
        const currentWidth: number = parseInt(box.style.width) || 100;
        const newSize: number = currentWidth === 100 ? 150 : 100;

        box.style.width = newSize + 'px';
        box.style.height = newSize + 'px';
        console.log("Size changed to:", newSize);
    }
}

function toggleHighlight(): void {
    console.log("💡 Toggling highlight...");

    const box = document.getElementById('shape-box') as HTMLDivElement;

    if (box) {
        box.classList.toggle('highlight');
        const hasHighlight: boolean = box.classList.contains('highlight');
        console.log("Highlight:", hasHighlight ? "ON" : "OFF");
    }
}

function resetBox(): void {
    console.log("🔄 Resetting box...");

    const box = document.getElementById('shape-box') as HTMLDivElement;

    if (box) {
        box.style.width = '100px';
        box.style.height = '100px';
        box.style.backgroundColor = '#3ca8e7ff';
        box.classList.remove('highlight');
        console.log("Box reset");
    }
}

// 4. CREATING AND ADDING ELEMENTS
function addTask(): void {
    console.log("➕ Adding new task...");

    const input = document.getElementById('task-input') as HTMLInputElement;
    const container = document.getElementById('dynamic-content') as HTMLDivElement;

    if (input && container) {
        const taskText: string = input.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        // Create new task object with TypeScript interface
        const newTask: Task = {
            id: ++taskId,
            text: taskText,
            completed: false
        };

        tasks.push(newTask);

        // Create HTML element
        const taskElement = document.createElement('div');
        taskElement.className = 'task-item';
        taskElement.innerHTML = `
            <span>Task ${newTask.id}: ${newTask.text}</span>
            <button onclick="removeTask(${newTask.id})" class="delete-btn">Delete</button>
        `;

        container.appendChild(taskElement);
        input.value = "";

        console.log("Task added:", newTask);
    }
}

function removeTask(id: number): void {
    console.log("🗑️ Removing task:", id);

    // Remove from TypeScript array
    const taskIndex: number = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
    }

    // Remove from DOM
    const container = document.getElementById('dynamic-content') as HTMLDivElement;
    if (container) {
        const taskElements = container.children;
        for (let i = 0; i < taskElements.length; i++) {
            const taskElement = taskElements[i] as HTMLElement;
            if (taskElement.innerHTML.includes(`Task ${id}:`)) {
                container.removeChild(taskElement);
                break;
            }
        }
    }

    console.log("Task removed");
}

function clearAllTasks(): void {
    console.log("🧹 Clearing all tasks...");

    tasks = [];
    taskId = 0;

    const container = document.getElementById('dynamic-content') as HTMLDivElement;
    if (container) {
        container.innerHTML = '<p>Tasks will appear here...</p>';
    }

    console.log("All tasks cleared");
}

// 5. EVENT HANDLING
function handleClick(): void {
    clickCount++;
    console.log("👆 Button clicked:", clickCount);

    const countElement = document.getElementById('click-count') as HTMLSpanElement;
    if (countElement) {
        countElement.textContent = clickCount.toString();
    }
}

function handleInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const display = document.getElementById('live-display') as HTMLParagraphElement;

    if (display) {
        const value: string = input.value;
        if (value.trim() === "") {
            display.textContent = "Live input will appear here...";
            display.style.color = "#7f8c8d";
        } else {
            display.textContent = `You typed: "${value}"`;
            display.style.color = "#2c3e50";
        }

        console.log("Input changed:", value);
    }
}

// 6. FORM HANDLING
function handleFormSubmit(event: Event): void {
    event.preventDefault();
    console.log("📝 Form submitted...");

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const name: string = formData.get('name') as string;
    const ageString: string = formData.get('age') as string;
    const age: number = parseInt(ageString);

    // TypeScript helps with validation
    if (name.trim() === "" || isNaN(age) || age < 1) {
        alert("Please enter valid name and age!");
        return;
    }

    // Create user object with TypeScript interface
    const user: User = {
        name: name,
        age: age
    };

    // Create user card
    const container = document.getElementById('user-cards') as HTMLDivElement;
    if (container) {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p>Age: ${user.age} years old</p>
            <p>Status: ${user.age >= 18 ? 'Adult' : 'Minor'}</p>
        `;
        container.appendChild(userCard);
    }

    form.reset();
    console.log("User created:", user);
}

// 7. TYPESCRIPT FEATURES DEMO
function showTypeInfo(): void {
    console.log("📊 Showing TypeScript type information...");

    const display = document.getElementById('info-display') as HTMLDivElement;

    if (display) {
        const info: string = `
            <h3>TypeScript Type Information:</h3>
            <ul>
                <li><strong>clickCount:</strong> ${typeof clickCount} = ${clickCount}</li>
                <li><strong>tasks:</strong> Task[] (length: ${tasks.length})</li>
                <li><strong>taskId:</strong> ${typeof taskId} = ${taskId}</li>
                <li><strong>Current time:</strong> ${new Date().toLocaleTimeString()}</li>
            </ul>
            <p><em>TypeScript helps us catch errors at compile time!</em></p>
        `;

        display.innerHTML = info;
        display.style.display = 'block';
        console.log("Type info displayed");
    }
}

function demonstrateNullSafety(): void {
    console.log("🛡️ Demonstrating null safety...");

    const display = document.getElementById('info-display') as HTMLDivElement;

    // Try to get a non-existent element
    const nonExistentElement = document.getElementById('does-not-exist');

    if (display) {
        let message: string;

        if (nonExistentElement === null) {
            message = `
                <h3>🛡️ Null Safety Demo:</h3>
                <p class="success">✅ TypeScript caught a null reference!</p>
                <p>Tried to get element 'does-not-exist': <code>null</code></p>
                <p><strong>TypeScript helps prevent runtime errors!</strong></p>
            `;
        } else {
            message = `
                <h3>🛡️ Null Safety Demo:</h3>
                <p class="error">❌ Unexpected: element was found</p>
            `;
        }

        display.innerHTML = message;
        display.style.display = 'block';
        console.log("Null safety demonstrated");
    }
}

// ===================================================
// INITIALIZATION - Make functions global for HTML
// ===================================================

// Make functions available globally for HTML onclick attributes
(window as any).selectAndShowElements = selectAndShowElements;
(window as any).changeText = changeText;
(window as any).addHtmlContent = addHtmlContent;
(window as any).changeColor = changeColor;
(window as any).changeSize = changeSize;
(window as any).toggleHighlight = toggleHighlight;
(window as any).resetBox = resetBox;
(window as any).addTask = addTask;
(window as any).removeTask = removeTask;
(window as any).clearAllTasks = clearAllTasks;
(window as any).handleClick = handleClick;
(window as any).showTypeInfo = showTypeInfo;
(window as any).demonstrateNullSafety = demonstrateNullSafety;

// Setup when DOM is ready
document.addEventListener('DOMContentLoaded', function (): void {
    console.log("🎉 DOM loaded! Setting up event listeners...");

    // Add event listeners
    const liveInput = document.getElementById('live-input') as HTMLInputElement;
    if (liveInput) {
        liveInput.addEventListener('input', handleInput);
    }

    const userForm = document.getElementById('user-form') as HTMLFormElement;
    if (userForm) {
        userForm.addEventListener('submit', handleFormSubmit);
    }

    // Add Enter key support for inputs
    const textInput = document.getElementById('text-input') as HTMLInputElement;
    if (textInput) {
        textInput.addEventListener('keypress', function (event: KeyboardEvent): void {
            if (event.key === 'Enter') {
                changeText();
            }
        });
    }

    const taskInput = document.getElementById('task-input') as HTMLInputElement;
    if (taskInput) {
        taskInput.addEventListener('keypress', function (event: KeyboardEvent): void {
            if (event.key === 'Enter') {
                addTask();
            }
        });
    }

    console.log("✅ All event listeners setup complete!");
    console.log("💡 Try the buttons and check the console!");
});