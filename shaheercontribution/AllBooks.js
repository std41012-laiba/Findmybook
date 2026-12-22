
document.addEventListener("DOMContentLoaded", function () {

    const books = [
        // THRILLER
        {
            title: "The Silent Patient",
            author: "Alex Michaelides",
            genre: "Thriller",
            isbn: "9781250301697"
        },
        {
            title: "Gone Girl",
            author: "Gillian Flynn",
            genre: "Thriller",
            isbn: "9780307588371"
        },
        {
            title: "The Housemaid",
            author: "Freida McFadden",
            genre: "Thriller",
            isbn: "9781538742570"
        },

        // MYSTERY
        {
            title: "And Then There Were None",
            author: "Agatha Christie",
            genre: "Mystery",
            isbn: "9780062073488"
        },
        {
            title: "The Hound of the Baskervilles",
            author: "Arthur Conan Doyle",
            genre: "Mystery",
            isbn: "9780451528018"
        },
        {
            title: "Murder on the Orient Express",
            author: "Agatha Christie",
            genre: "Mystery",
            isbn: "9780062693662"
        },

        // ROMANCE
        {
            title: "The Notebook",
            author: "Nicholas Sparks",
            genre: "Romance",
            isbn: "9781455582877"
        },
        {
            title: "Me Before You",
            author: "Jojo Moyes",
            genre: "Romance",
            isbn: "9780143124542"
        },

        // FICTION
        {
            title: "The Alchemist",
            author: "Paulo Coelho",
            genre: "Fiction",
            isbn: "9780062315007"
        },
        {
            title: "The Kite Runner",
            author: "Khaled Hosseini",
            genre: "Fiction",
            isbn: "9781594631931"
        },

        // FANTASY
        {
            title: "Harry Potter and the Philosopher's Stone",
            author: "J.K. Rowling",
            genre: "Fantasy",
            isbn: "9780590353427"
        },
        {
            title: "The Hobbit",
            author: "J.R.R. Tolkien",
            genre: "Fantasy",
            isbn: "9780547928227"
        },

        // SELF-HELP
        {
            title: "Atomic Habits",
            author: "James Clear",
            genre: "Self-help",
            isbn: "9780735211292"
        },
        {
            title: "The 7 Habits of Highly Effective People",
            author: "Stephen Covey",
            genre: "Self-help",
            isbn: "9781982137274"
        },

        // EDUCATIONAL
        {
            title: "A Brief History of Time",
            author: "Stephen Hawking",
            genre: "Educational",
            isbn: "9780553380163"
        },
        {
            title: "The Selfish Gene",
            author: "Richard Dawkins",
            genre: "Educational",
            isbn: "9780198788607"
        }
    ];

    const booksGrid = document.getElementById("allBooksGrid");
    const searchInput = document.getElementById("allBooksSearch");
    const countDisplay = document.getElementById("allBookCount");
    const noResults = document.getElementById("allBooksNoResults");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let selectedGenre = "All";

    function displayBooks() {

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredBooks = books.filter(function (book) {

            const matchesSearch =
                book.title.toLowerCase().includes(searchText) ||
                book.author.toLowerCase().includes(searchText);

            const matchesGenre =
                selectedGenre === "All" ||
                book.genre === selectedGenre;

            return matchesSearch && matchesGenre;
        });

        booksGrid.innerHTML = "";

        filteredBooks.forEach(function (book) {

            const bookCard = document.createElement("div");
            bookCard.className = "book-card";

            bookCard.innerHTML = `
                <img
                    src="https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg"
                    alt="${book.title}"
                    onerror="this.style.display='none';"
                >

                <h3>${book.title}</h3>

                <p class="book-author">By ${book.author}</p>

                <p class="book-genre">${book.genre}</p>
            `;

            booksGrid.appendChild(bookCard);
        });

        countDisplay.textContent =
            filteredBooks.length + " Books";

        noResults.hidden = filteredBooks.length !== 0;
    }

    // Search functionality
    searchInput.addEventListener("input", displayBooks);

    // Genre filter functionality
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedGenre = button.dataset.genre;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displayBooks();
        });

    });

    // Display all books when the page loads
    displayBooks();

});
