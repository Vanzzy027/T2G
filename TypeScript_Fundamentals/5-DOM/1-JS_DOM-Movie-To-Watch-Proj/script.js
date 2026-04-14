document.addEventListener("DOMContentLoaded", function () {

    // What it does: Selects the <ul> element inside the element with the id="movie-list".
// Why it's needed: This is where the movie list is displayed. The code will manipulate this list by adding or removing <li> elements.
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete movies
    list.addEventListener("click", function (e) {
        // What it does: Adds a click event listener to the list (<ul> element).
{/* Why it's needed: This listens for clicks on any child element of the list, such as the delete button. */}
        if (e.target.className == 'delete') {
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }
    })

    //add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }


        const li = document.createElement('li');
        const movieName = document.createElement('span')
        const deleteBtn = document.createElement('span')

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
    })

})