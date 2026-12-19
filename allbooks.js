document.addEventListener("DOMContentLoaded", function () {

    const cover = function (isbn) {
        return "https://covers.openlibrary.org/b/isbn/" + isbn + "-L.jpg";
    };

    // [title, author, genre, image]
    const bookList = [

        // ROMANCE
        ["Pride and Prejudice", "Jane Austen", "Romance", "images/pride.jpg"],
        ["Jane Eyre", "Charlotte Brontë", "Romance", "images/jane-eyre.jpg"],
        ["Persuasion", "Jane Austen", "Romance", "images/persuation.jpg"],
        ["Emma", "Jane Austen", "Romance", "images/emma.jpg"],
        ["The Love Hypothesis", "Ali Hazelwood", "Romance", "images/love-hypothesis.jpg"],
        ["The Hating Game", "Sally Thorne", "Romance", "images/hating.jpg"],
        ["Book Lovers", "Emily Henry", "Romance", "images/booklovers.jpg"],
        ["To All the Boys I've Loved Before", "Jenny Han", "Romance", "images/toalltheboys.jpg"],
        ["People We Meet on Vacation", "Emily Henry", "Romance", "images/pplwemeet.jpg"],
        ["Beach Read", "Emily Henry", "Romance", "images/beachraed.jpg"],

        // FICTION
        ["To Kill a Mockingbird", "Harper Lee", "Fiction", "images/tokill.jpg"],
        ["The Alchemist", "Paulo Coelho", "Fiction", "images/alchemist.jpg"],
        ["The Kite Runner", "Khaled Hosseini", "Fiction", "images/kite.jpg"],
        ["A Thousand Splendid Suns", "Khaled Hosseini", "Fiction", "images/suns.jpg"],
        ["Little Women", "Louisa May Alcott", "Fiction", "images/little.jpg"],
        ["The Great Gatsby", "F. Scott Fitzgerald", "Fiction", "images/greatgatsby.jpg"],
        ["The Book Thief", "Markus Zusak", "Fiction", "images/booktheif.jpg"],
        ["Life of Pi", "Yann Martel", "Fiction", "images/pi.jpg"],
        ["The Midnight Library", "Matt Haig", "Fiction", "images/library.jpg"],
        ["A Man Called Ove", "Fredrik Backman", "Fiction", "images/ove.jpg"],

        // FANTASY
        ["Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "Fantasy", "images/harry-potter.jpg"],
        ["The Hobbit", "J.R.R. Tolkien", "Fantasy", "images/the-hobbit.jpg"],
        ["Harry Potter and the Chamber of Secrets", "J.K. Rowling", "Fantasy", "images/chamber-secrets.jpg"],
        ["A Game of Thrones", "George R.R. Martin", "Fantasy", "images/game-of-thrones.jpg"],
        ["The Lion, the Witch and the Wardrobe", "C.S. Lewis", "Fantasy", "images/narnia.jpg"],
        ["The Fellowship of the Ring", "J.R.R. Tolkien", "Fantasy", "images/fellowship.jpg"],
        ["The Name of the Wind", "Patrick Rothfuss", "Fantasy", "images/name-of-wind.jpg"],
        ["The Golden Compass", "Philip Pullman", "Fantasy", "images/golden-compass.jpg"],
        ["The Lightning Thief", "Rick Riordan", "Fantasy", "images/lightning-thief.jpg"],
        ["Eragon", "Christopher Paolini", "Fantasy", "images/eragon.jpg"],

        // SELF-HELP
        ["Atomic Habits", "James Clear", "Self-help", "images/atomic-habits.jpg"],
        ["The Psychology of Money", "Morgan Housel", "Self-help", "images/psychology-money.jpg"],
        ["Think and Grow Rich", "Napoleon Hill", "Self-help", "images/think-grow-rich.jpg"],
        ["The 7 Habits of Highly Effective People", "Stephen R. Covey", "Self-help", "images/seven-habits.jpg"],
        ["How to Win Friends and Influence People", "Dale Carnegie", "Self-help", "images/win-friends.jpg"],
        ["Deep Work", "Cal Newport", "Self-help", "images/deep-work.jpg"],
        ["The Power of Now", "Eckhart Tolle", "Self-help", "images/power-of-now.jpg"],
        ["Rich Dad Poor Dad", "Robert Kiyosaki", "Self-help", "images/rich-dad-poor-dad.jpg"],
        ["Mindset", "Carol S. Dweck", "Self-help", "images/mindset.jpg"],
        ["Ikigai", "Héctor García and Francesc Miralles", "Self-help", "images/ikigai.jpg"],

        // EDUCATIONAL
        ["A Brief History of Time", "Stephen Hawking", "Educational", "images/brief-history.jpg"],
        ["Cosmos", "Carl Sagan", "Educational", "images/cosmos.jpg"],
        ["Sapiens", "Yuval Noah Harari", "Educational", "images/sapiens.jpg"],
        ["The Selfish Gene", "Richard Dawkins", "Educational", "images/selfish-gene.jpg"],
        ["The Origin of Species", "Charles Darwin", "Educational", "images/origin-species.jpg"],
        ["A Short History of Nearly Everything", "Bill Bryson", "Educational", "images/short-history.jpg"],
        ["How to Read a Book", "Mortimer J. Adler", "Educational", "images/how-to-read.jpg"],
        ["Guns, Germs, and Steel", "Jared Diamond", "Educational", "images/guns-germs-steel.jpg"],
        ["The Art of Learning", "Josh Waitzkin", "Educational", "images/art-of-learning.jpg"],
        ["The Body: A Guide for Occupants", "Bill Bryson", "Educational", "images/the-body.jpg"],

        // MYSTERY
["The Hound of the Baskervilles", "Arthur Conan Doyle", "Mystery", "images/hound-baskervilles.jpg"],
["And Then There Were None", "Agatha Christie", "Mystery", "images/and-then-none.jpg"],
["Murder on the Orient Express", "Agatha Christie", "Mystery", "images/orient-express.jpg"],
["The Girl with the Dragon Tattoo", "Stieg Larsson", "Mystery", "images/dragon-tattoo.jpg"],
["Gone Girl", "Gillian Flynn", "Mystery", "images/gone-girl.jpg"],
["The Da Vinci Code", "Dan Brown", "Mystery", "images/da-vinci-code.jpg"],
["The Silent Patient", "Alex Michaelides", "Mystery", "images/silent-patient.jpg"],
["The Maltese Falcon", "Dashiell Hammett", "Mystery", "images/maltese-falcon.jpg"],
["The Big Sleep", "Raymond Chandler", "Mystery", "images/big-sleep.jpg"],
["The Woman in White", "Wilkie Collins", "Mystery", "images/woman-in-white.jpg"],
        // THRILLER
        ["The Silent Patient", "Alex Michaelides", "Thriller", "images/silent-patient.jpg"],
        ["Gone Girl", "Gillian Flynn", "Thriller", "images/gone-girl.jpg"],
        ["The Housemaid", "Freida McFadden", "Thriller", "images/housemaid.jpg"],
        ["The Girl with the Dragon Tattoo", "Stieg Larsson", "Thriller", "images/dragon-tattoo.jpg"],
        ["The Da Vinci Code", "Dan Brown", "Thriller", "images/da-vinci-code.jpg"],
        ["The Couple Next Door", "Shari Lapena", "Thriller", "images/nextdoor.jpg"],
        ["The Woman in Cabin 10", "Ruth Ware", "Thriller", "images/cabin10.jpg"],
        ["The Guest List", "Lucy Foley", "Thriller", "images/guestlist.jpg"],
        ["Behind Closed Doors", "B. A. Paris", "Thriller", "images/behindclosed.jpg"],
        ["The Last Mrs. Parrish", "Liv Constantine", "Thriller", "images/lastmrsparrish.jpg"]
    ];

    const books = bookList.map(function (item) {
        return { title: item[0], author: item[1], genre: item[2], image: item[3] };
    });

    const booksGrid = document.getElementById("allBooksGrid");
    const searchInput = document.getElementById("allBooksSearch");
    const countDisplay = document.getElementById("allBookCount");
    const noResults = document.getElementById("allBooksNoResults");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let selectedGenre = "All";

    function escapeText(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c];
        });
    }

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
                    src="${book.image}"
                    alt="${escapeText(book.title)}"
                    onerror="this.style.display='none';"
                >

                <h3>${escapeText(book.title)}</h3>

                <p class="book-author">By ${escapeText(book.author)}</p>

                <p class="book-genre">${escapeText(book.genre)}</p>
            `;

            booksGrid.appendChild(bookCard);
        });

        countDisplay.textContent = filteredBooks.length + " Books";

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