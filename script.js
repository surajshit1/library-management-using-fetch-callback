const searchInputEl = document.getElementById("searchInput");
const searchResultsEl = document.getElementById("searchResults");

function displayResult(result) {
    searchResultsEl.textContent = "";

    if (result.length === 0) {
        searchResultsEl.textContent = "No results found";
        return;
    }

    result.forEach(function(book) {
        const bookContainer = document.createElement('div');
        bookContainer.classList.add('mb-6');

        const bookImage = document.createElement('img');
        bookImage.src = book.imageLink;
        bookImage.alt = book.title || "book image";
        bookImage.classList.add('mx-auto', 'mb-2');

        const authorName = document.createElement('p');
        authorName.textContent = book.author;
        authorName.classList.add("text-black");

        bookContainer.appendChild(bookImage);
        bookContainer.appendChild(authorName);
        searchResultsEl.appendChild(bookContainer);
    });
}

function searchBook(event) {
    if (event.key === "Enter") {
        const searchValue = searchInputEl.value;
        searchResultsEl.textContent = "Loading...";

        const url = "https://apis.ccbp.in/book-store?title=" + searchValue;

        const option = {
            method: 'GET',
        }

        fetch(url, option)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                displayResult(data.search_results);
            })
            .catch(function(error) {
                searchResultsEl.textContent = "Something went wrong";
                console.error(error);
            });
    }
}

searchInputEl.addEventListener('keydown', searchBook);