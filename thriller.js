
// ========================================
// FINDMYBOOK - THRILLER BOOKS
// ========================================


// BOOK COLLECTION

const thrillerBooks = [

    {
        id: 1,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        isbn: "9781250301697",
        genre: "Thriller",
        description: "Alicia Berenson is a famous painter who suddenly stops speaking after a shocking incident. A psychotherapist becomes determined to uncover her secret."
    },

    {
        id: 2,
        title: "Gone Girl",
        author: "Gillian Flynn",
        isbn: "9780307588371",
        genre: "Thriller",
        description: "When Amy Dunne disappears, her husband Nick becomes the centre of a mysterious investigation filled with secrets and unexpected twists."
    },

    {
        id: 3,
        title: "The Housemaid",
        author: "Freida McFadden",
        isbn: "9781538742570",
        image: "images/housemaid.jpg",
        genre: "Thriller",
        description: "A young woman accepts a job as a housemaid for a wealthy family, only to discover that the household hides disturbing secrets."
    },

    {
        id: 4,
        title: "The Girl with the Dragon Tattoo",
        author: "Stieg Larsson",
        isbn: "9780307454546",
        genre: "Thriller",
        description: "A journalist and a brilliant hacker investigate a decades-old disappearance connected to a wealthy family."
    },

    {
        id: 5,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        isbn: "9780307474278",
        genre: "Thriller",
        description: "A mysterious murder leads a professor into a dangerous search involving secret societies, historical clues and hidden messages."
    },

        {
        id: 6,
        title: "The Couple Next Door",
        author: "Shari Lapena",
        isbn: "9780553394182",
        image: "images/nextdoor.jpg",
        genre: "Thriller",
        description: "A couple returns home from a dinner party to discover their baby has disappeared. Their seemingly perfect lives begin to unravel."
    },
    {
        id: 7,
        title: "The Woman in Cabin 10",
        author: "Ruth Ware",
        isbn: "9780062366283",
        image: "images/cabin10.jpg",
        genre: "Thriller",
        description: "A travel journalist witnesses something suspicious aboard a luxury cruise ship, but nobody believes what she claims to have seen."
    },

    {
        id: 8,
        title: "The Guest List",
        author: "Lucy Foley",
        isbn: "9780062868930",
        image: "images/guestlist.jpg",
        genre: "Thriller",
        description: "A wedding on a remote island takes a dark turn when secrets and tensions among the guests come to light."
    },

    {
        id: 9,
        title: "Behind Closed Doors",
        author: "B. A. Paris",
        isbn: "9781250133731",
        image: "images/behindclosed.jpg",
        genre: "Thriller",
        description: "A seemingly perfect marriage hides a disturbing reality behind closed doors."
    },

    {
        id: 10,
        title: "The Last Mrs. Parrish",
        author: "Liv Constantine",
        isbn: "9781501174195",
        image: "images/lastmrsparrish.jpg",
        genre: "Thriller",
        description: "A woman becomes fascinated with a wealthy couple and plans to enter their luxurious world, but appearances can be deceiving."
    }
];


// IMAGE URL GENERATOR

function getBookImage(book) {
    return book.image || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
}

// LOCAL STORAGE FUNCTIONS

function getSavedBooks(key) {
    try {
        const saved = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}


function saveBooks(key, books) {
    localStorage.setItem(key, JSON.stringify(books));
}


// UPDATE WISHLIST COUNT

function updateWishlistCount() {
    const wishlist = getSavedBooks("wishlistBooks");

    const countElement = document.getElementById("wish-count");

    if (countElement) {
        countElement.textContent = wishlist.length;
    }
}


// ESCAPE TEXT BEFORE INSERTING INTO HTML

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}


// DISPLAY BOOKS
function displayThrillerBooks(searchText = "") {

    const grid = document.getElementById("thrillerGrid");
    const noResults = document.getElementById("noResults");

    if (!grid) return;

    const search = searchText.toLowerCase().trim();

    const filteredBooks = thrillerBooks.filter(book =>
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search)
    );

    grid.innerHTML = "";

    noResults.hidden = filteredBooks.length !== 0;

    filteredBooks.forEach(book => {
        const favorites = getSavedBooks("favoriteBooks");
        const wishlist = getSavedBooks("wishlistBooks");
        const reviews = getSavedBooks("bookReviews");

        const isFavorite = favorites.some(item => item.title === book.title);

        const isWishlisted = wishlist.some(item => item.title === book.title);

        const bookReviews = reviews.filter(item => item.title === book.title);

        let averageRating = "Not rated yet";

        if (bookReviews.length > 0) {
            const average = bookReviews.reduce(
                (total, review) => total + review.rating, 0
            ) / bookReviews.length;

            averageRating = "★ " + average.toFixed(1) + "/5";
        }

        const card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `
            <img
                src="${getBookImage(book)}"
                alt="${escapeHTML(book.title)}"
                onerror="this.style.display='none';"
>

            <h3>${escapeHTML(book.title)}</h3>

            <p class="book-author">
                By ${escapeHTML(book.author)}
            </p>

            <p class="book-rating">
                ${averageRating}
                (${bookReviews.length} reviews)
            </p>

            <p class="book-description">
                ${escapeHTML(book.description)}
            </p>

            <div class="book-actions">

                <button
                    class="${isFavorite ? 'favorite-active' : ''}"
                    data-action="favorite"
                    data-id="${book.id}">
                    ${isFavorite ? '♥ Remove Favorite' : '♡ Add to Favorites'}
                </button>

                <button
                    class="${isWishlisted ? 'wishlist-active' : ''}"
                    data-action="wishlist"
                    data-id="${book.id}">
                    ${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>

                <button data-action="details" data-id="${book.id}">
                    View Details
                </button>

                <button data-action="review" data-id="${book.id}">
                    Rate & Review
                </button>

            </div>
        `;

        grid.appendChild(card);

    });

}


// ADD OR REMOVE FAVORITES AND WISHLIST

function toggleSavedBook(key, book) {

    let savedBooks = getSavedBooks(key);

    const exists = savedBooks.some(item => item.title === book.title);

    if (exists) {

        savedBooks = savedBooks.filter(
            item => item.title !== book.title
        );

    } else {

        savedBooks.push({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            image: getBookImage(book)
        });

    }

    saveBooks(key, savedBooks);

    updateWishlistCount();

    return !exists;
}


// VIEW BOOK DETAILS

function showBookDetails(book) {

    const dialog = document.getElementById("bookDialog");
    const content = document.getElementById("dialogContent");

    content.innerHTML = `
        <img
            src="${getBookImage(book)}"
            class="dialog-book-image"
            alt="${escapeHTML(book.title)}"
        >

        <h2 class="dialog-book-title">
            ${escapeHTML(book.title)}
        </h2>

        <p class="dialog-book-author">
            By ${escapeHTML(book.author)}
        </p>

        <p><strong>Genre:</strong> ${escapeHTML(book.genre)}</p>

        <br>

        <p class="dialog-book-description">
            ${escapeHTML(book.description)}
        </p>
    `;

    dialog.showModal();

}


// RATE AND REVIEW

function rateAndReview(book) {

    const ratingInput = prompt(
        "Rate " + book.title + " from 1 to 5 stars:"
    );

    if (ratingInput === null) return;

    const rating = Number(ratingInput);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {

        alert("Please enter a valid rating between 1 and 5.");

        return;
    }

    const review = prompt("Write your review:");

    if (review === null || review.trim() === "") {

        alert("Please enter a review.");

        return;
    }

    const reviews = getSavedBooks("bookReviews");

    reviews.push({
        title: book.title,
        author: book.author,
        rating: rating,
        review: review.trim()
    });

    saveBooks("bookReviews", reviews);

    alert("Thank you! Your review has been saved.");

    displayThrillerBooks(
        document.getElementById("thrillerSearch").value
    );

}


// HANDLE BUTTON CLICKS

document.addEventListener("DOMContentLoaded", function() {

    displayThrillerBooks();

    updateWishlistCount();


    // SEARCH FUNCTIONALITY

    const searchInput = document.getElementById("thrillerSearch");

    searchInput.addEventListener("input", function() {

        displayThrillerBooks(searchInput.value);

    });


    // BOOK BUTTON FUNCTIONALITY

    document.getElementById("thrillerGrid").addEventListener(
        "click",
        function(event) {

            const button = event.target.closest("button");

            if (!button) return;

            const bookId = Number(button.dataset.id);

            const action = button.dataset.action;

            const book = thrillerBooks.find(item => item.id === bookId);

            if (!book) return;


            if (action === "favorite") {

                const added = toggleSavedBook("favoriteBooks", book);

                alert(
                    added
                    ? "Book added to Favorites!"
                    : "Book removed from Favorites!"
                );

                displayThrillerBooks(searchInput.value);

            }


            if (action === "wishlist") {

                const added = toggleSavedBook("wishlistBooks", book);

                alert(
                    added
                    ? "Book added to Wishlist!"
                    : "Book removed from Wishlist!"
                );

                displayThrillerBooks(searchInput.value);

            }


            if (action === "details") {

                showBookDetails(book);

            }


            if (action === "review") {

                rateAndReview(book);

            }

        }
    );


    // CLOSE DETAILS POPUP

    const dialog = document.getElementById("bookDialog");

    document.getElementById("closeDialog").addEventListener(
        "click",
        function() {
            dialog.close();
        }
    );


    dialog.addEventListener("click", function(event) {

        if (event.target === dialog) {
            dialog.close();
        }

    });

});
