// TypeScript Movie To Watch App
// This demonstrates DOM manipulation with proper TypeScript types

document.addEventListener("DOMContentLoaded", function (): void {
    console.log("gdgshdgdhsdg")

    // What it does: Selects the <ul> element inside the element with the id="movie-list".
    // Why it's needed: This is where the movie list is displayed. The code will manipulate this list by adding or removing <li> elements.
    const list = document.querySelector("#movie-list ul") as HTMLUListElement;
    const forms = document.forms;

    // Check if list exists before using it
    if (!list) {
        console.error("Movie list not found!");
        return;
    }

    // delete movies
    list.addEventListener("click", function (e: Event): void {
        // What it does: Adds a click event listener to the list (<ul> element).
        // Why it's needed: This listens for clicks on any child element of the list, such as the delete button.

        const target = e.target as HTMLElement;

        if (target && target.className === 'delete') {
            const li = target.parentElement;
            if (li && li.parentNode) {
                li.parentNode.removeChild(li);
            }
        }
    });

    // add movie
    const addMovieForm = forms.namedItem('add-movie') as HTMLFormElement;

    if (!addMovieForm) {
        console.error("Add movie form not found!");
        return;
    }

    addMovieForm.addEventListener("submit", function (e: SubmitEvent): void {
        e.preventDefault();

        // get the input value
        const inputElement = addMovieForm.querySelector('input[type="text"]') as HTMLInputElement;

        if (!inputElement) {
            console.error("Input element not found!");
            return;
        }

        const value: string = inputElement.value.trim();

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }

        // create elements
        const li = document.createElement('li');
        const movieName = document.createElement('span');
        const deleteBtn = document.createElement('span');

        // adding content
        movieName.textContent = value;
        deleteBtn.textContent = 'Delete';

        // adding classes
        movieName.classList.add('name');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(deleteBtn);
        list.appendChild(li);

        // reset the form
        addMovieForm.reset();

        console.log(`Added movie: ${value}`);
    });

});