
// ==========================================
// FINDMYBOOK - COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// SECTION 1: GENRE PAGES
// RESPONSIBILITY: LAIBA / SHARED
// ==========================================
// Search, Favorites, Wishlist, Details and Reviews

document.addEventListener("DOMContentLoaded", function () {

  const bookCards = document.querySelectorAll(".book-card");
  const container = document.querySelector(".container");
  const bookGrid = document.querySelector(".book-grid");

  if (!container || !bookGrid || bookGrid.id) return;

  // Get saved data from localStorage
  function getSaved(key) {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  // Escape special HTML characters
  function escapeText(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[c];
    });
  }

  // LAIBA: Search books by title or author
  const searchBox = document.createElement("input");
  searchBox.type = "text";
  searchBox.className = "page-search";
  searchBox.placeholder = "Search books by title or author...";
  container.insertBefore(searchBox, bookGrid);

  searchBox.addEventListener("input", function () {
    const searchText = searchBox.value.toLowerCase();

    bookCards.forEach(function (card) {
      const title = card.querySelector("h3").innerText.toLowerCase();
      const author = card.querySelectorAll("p")[0].innerText.toLowerCase();

      card.style.display =
        title.includes(searchText) || author.includes(searchText)
          ? ""
          : "none";
    });
  });

  // LAIBA: Create book details popup
  const dialog = document.createElement("dialog");
  dialog.className = "book-dialog";

  dialog.innerHTML =
    '<button class="dialog-close">&times;</button><div class="dialog-content"></div>';

  document.body.appendChild(dialog);

  const dialogContent = dialog.querySelector(".dialog-content");

  dialog.querySelector(".dialog-close").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  const bannerTitle = document.querySelector(".genre-banner h2");

  const genre = bannerTitle
    ? bannerTitle.innerText.replace(" Books Collection", "")
    : "";

  bookCards.forEach(function (card) {

    const title = card.querySelector("h3").innerText;
    const paragraphs = card.querySelectorAll("p");
    const author = paragraphs[0].innerText;
    const description = paragraphs[1].innerText;
    const image = card.querySelector("img").getAttribute("src");

    // Display average rating
    const ratingLine = document.createElement("p");
    ratingLine.className = "book-rating";
    paragraphs[0].after(ratingLine);

    // Create book action buttons
    const actions = document.createElement("div");
    actions.className = "book-actions";

    actions.innerHTML =
      '<button data-action="favorite"></button>' +
      '<button data-action="wishlist"></button>' +
      '<button data-action="details">View Details</button>' +
      '<button data-action="review">Rate &amp; Review</button>';

    card.appendChild(actions);

    const favoriteButton = actions.querySelector('[data-action="favorite"]');
    const wishlistButton = actions.querySelector('[data-action="wishlist"]');
    const detailsButton = actions.querySelector('[data-action="details"]');
    const reviewButton = actions.querySelector('[data-action="review"]');

    // Update buttons and book ratings
    function refresh() {

      const isFavorite = getSaved("favoriteBooks")
        .some(b => b.title === title);

      const isWishlisted = getSaved("wishlistBooks")
        .some(b => b.title === title);

      favoriteButton.textContent = isFavorite
        ? "♥ Remove Favorite"
        : "♡ Add to Favorites";

      favoriteButton.classList.toggle("favorite-active", isFavorite);

      wishlistButton.textContent = isWishlisted
        ? "Remove from Wishlist"
        : "Add to Wishlist";

      wishlistButton.classList.toggle("wishlist-active", isWishlisted);

      const reviews = getSaved("bookReviews")
        .filter(r => r.title === title);

      if (reviews.length > 0) {

        const average = reviews.reduce(
          (sum, r) => sum + r.rating, 0
        ) / reviews.length;

        ratingLine.textContent =
          "★ " + average.toFixed(1) +
          "/5 (" + reviews.length + " reviews)";

      } else {

        ratingLine.textContent = "Not rated yet (0 reviews)";
      }
    }

    // LAIBA: Add or remove Favorites and Wishlist books
    function toggleSaved(key) {

      let saved = getSaved(key);

      const exists = saved.some(b => b.title === title);

      if (exists) {
        saved = saved.filter(b => b.title !== title);
      } else {
        saved.push({
          title,
          author,
          genre,
          image,
          description
        });
      }

      localStorage.setItem(key, JSON.stringify(saved));

      return !exists;
    }

    favoriteButton.addEventListener("click", function () {

      const added = toggleSaved("favoriteBooks");

      alert(
        added
          ? "Book added to Favorites!"
          : "Book removed from Favorites!"
      );

      refresh();
    });

    wishlistButton.addEventListener("click", function () {

      const added = toggleSaved("wishlistBooks");

      alert(
        added
          ? "Book added to Wishlist!"
          : "Book removed from Wishlist!"
      );

      refresh();
    });

    // LAIBA: Display complete book details
    detailsButton.addEventListener("click", function () {

      dialogContent.innerHTML =
        '<img class="dialog-book-image" src="' +
        escapeText(image) + '" alt="' + escapeText(title) + '">' +

        '<h2 class="dialog-book-title">' +
        escapeText(title) + "</h2>" +

        '<p class="dialog-book-author">' +
        escapeText(author) + "</p>" +

        "<p><strong>Genre:</strong> " +
        escapeText(genre) + "</p><br>" +

        '<p class="dialog-book-description">' +
        escapeText(description) + "</p>";

      dialog.showModal();
    });

    // LAIBA: Rate and Review popup
    reviewButton.addEventListener("click", function () {

      let selectedRating = 0;

      // Create rating popup
      const ratingDialog = document.createElement("dialog");

      ratingDialog.style.padding = "25px";
      ratingDialog.style.border = "none";
      ratingDialog.style.borderRadius = "12px";
      ratingDialog.style.textAlign = "center";
      ratingDialog.style.minWidth = "280px";

      ratingDialog.innerHTML = `
        <h2>Rate This Book</h2>
        <p>Select your star rating</p>

        <div class="rating-stars" style="font-size: 35px; margin: 15px 0;">
          <span data-star="1" style="cursor:pointer;">☆</span>
          <span data-star="2" style="cursor:pointer;">☆</span>
          <span data-star="3" style="cursor:pointer;">☆</span>
          <span data-star="4" style="cursor:pointer;">☆</span>
          <span data-star="5" style="cursor:pointer;">☆</span>
        </div>

        <button class="rating-ok">OK</button>
        <button class="rating-cancel">Cancel</button>
      `;

      document.body.appendChild(ratingDialog);

      const stars = ratingDialog.querySelectorAll("[data-star]");

      // Select and highlight stars
      stars.forEach(function (star) {

        star.addEventListener("click", function () {

          selectedRating = Number(star.dataset.star);

          stars.forEach(function (s) {

            const value = Number(s.dataset.star);

            s.textContent =
              value <= selectedRating ? "★" : "☆";

            s.style.color =
              value <= selectedRating ? "#f5b301" : "#888";

          });

        });

      });

      // Cancel rating
      ratingDialog.querySelector(".rating-cancel")
        .addEventListener("click", function () {

          ratingDialog.close();
          ratingDialog.remove();

        });

      // Submit rating and ask for review
      ratingDialog.querySelector(".rating-ok")
        .addEventListener("click", function () {

          if (selectedRating === 0) {
            alert("Please select a star rating first!");
            return;
          }

          ratingDialog.close();
          ratingDialog.remove();

          const review = prompt("Write your review:");

          if (review === null) return;

          if (review.trim() === "") {
            alert("Please write a review.");
            return;
          }

          // Save rating and review
          const reviews = getSaved("bookReviews");

          reviews.push({
            title: title,
            author: author,
            rating: selectedRating,
            review: review.trim()
          });

          localStorage.setItem(
            "bookReviews",
            JSON.stringify(reviews)
          );

          alert("Review submitted successfully!");

          refresh();

        });

      ratingDialog.showModal();

    });

    refresh();

  });

});


// ==========================================
// SECTION 2: WISHLIST AND PROFILE
// RESPONSIBILITY: AREESHA
// ==========================================
// Displays wishlist and favorite books on user pages

document.addEventListener("DOMContentLoaded", function () {

  // Get saved books
  function getBooks(key) {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  // Update wishlist count
  function updateCount() {

    const count = document.getElementById("wish-count");

    if (count) {
      count.innerText = getBooks("wishlistBooks").length;
    }
  }

  // Display wishlist or favorite books
  function showBooks(gridId, key, limit) {

    const grid = document.getElementById(gridId);

    if (!grid) return;

    const books = getBooks(key);

    grid.innerHTML = "";

    books.slice(0, limit).forEach(function (book) {

      const card = document.createElement("div");
      card.className = "book-card";

      card.innerHTML =
        '<img src="' + book.image + '" alt="Book cover">' +
        "<h3>" + book.title + "</h3>" +
        "<p>" + book.author + "</p>" +
        '<button class="btn">Remove</button>';

      // Remove saved book
      card.querySelector("button").addEventListener("click", function () {

        const remaining = getBooks(key)
          .filter(b => b.title !== book.title);

        localStorage.setItem(key, JSON.stringify(remaining));

        showBooks(gridId, key, limit);
        updateCount();
      });

      grid.appendChild(card);
    });

    // Show message when wishlist is empty
    const empty = document.getElementById("emptyWishlist");

    if (empty && gridId === "wishlistGrid") {
      empty.style.display = books.length ? "none" : "block";
    }
  }

  // Display wishlist and top four favorite books
  showBooks("wishlistGrid", "wishlistBooks", 100);
  showBooks("favBooksGrid", "favoriteBooks", 4);

  updateCount();

  document.addEventListener("click", updateCount);
});


// ==========================================
// SECTION 3: LOGIN AND SIGNUP
// RESPONSIBILITY: AREESHA
// ==========================================
// Handles login and account creation

// Handle login form
function handleLogin(event) {

  event.preventDefault();

  alert("Logged in!");

  window.location.href = "index.html";
}

// Handle signup form
function handleSignup(event) {

  event.preventDefault();

  const name =
    document.getElementById("signupName")?.value || "Reader";

  const email =
    document.getElementById("signupEmail")?.value || "";

  localStorage.setItem(
    "findmybook_user",
    JSON.stringify({ name, email })
  );

  alert("Account created for " + name + "!");

  window.location.href = "index.html";
}


// ==========================================
// SECTION 4: SUGGESTED BOOKS
// RESPONSIBILITY: LAIBA
// ==========================================
// Tracks user activity and recommends books

document.addEventListener("DOMContentLoaded", function () {

  // Get recommendation data
  function getData(key) {

    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  // Save recommendation data
  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Track books opened by the user
  function trackBook(book) {

    let history = getData("viewedBooks");

    history = history.filter(b => b.title !== book.title);

    history.unshift(book);

    saveData("viewedBooks", history.slice(0, 100));
  }

  // Collect books from genre pages
  const banner = document.querySelector(".genre-banner h2");
  const cards = document.querySelectorAll(".book-card");

  if (cards.length > 0) {

    cards.forEach(function (card) {

      const title = card.querySelector("h3")?.innerText;
      const author = card.querySelectorAll("p")[0]?.innerText;
      const image = card.querySelector("img")?.getAttribute("src");

      const genreText =
        card.querySelector(".book-genre")?.innerText;

      const genre = genreText || (
        banner
          ? banner.innerText.replace(" Books Collection", "").trim()
          : ""
      );

      if (!title || !author || !image || !genre) return;

      const book = {
        title: title,
        author: author,
        genre: genre,
        image: image
      };

      // Add or update book in catalog
      let catalog = getData("bookCatalog");

      if (!catalog.some(b => b.title === title)) {
        catalog.push(book);
      } else {
        catalog = catalog.map(b =>
          b.title === title ? book : b
        );
      }

      saveData("bookCatalog", catalog);
    });
  }

  // Track View Details clicks
  document.addEventListener("click", function (event) {

    const detailsButton =
      event.target.closest('[data-action="details"]');

    if (!detailsButton) return;

    const card = detailsButton.closest(".book-card");

    if (!card) return;

    const title = card.querySelector("h3")?.innerText;
    const author = card.querySelectorAll("p")[0]?.innerText;
    const image = card.querySelector("img")?.getAttribute("src");

    const genreText =
      card.querySelector(".book-genre")?.innerText;

    const genre = genreText || (
      banner
        ? banner.innerText.replace(" Books Collection", "").trim()
        : ""
    );

    if (title && author && image && genre) {
      trackBook({ title, author, image, genre });
    }
  });

  // Track user searches
  document.addEventListener("input", function (event) {

    if (
      event.target.id !== "searchInput" &&
      event.target.id !== "allBooksSearch" &&
      !event.target.classList.contains("page-search")
    ) return;

    const query = event.target.value.trim().toLowerCase();

    if (query.length < 2) return;

    let searches = getData("bookSearchHistory");

    if (searches[0] !== query) {
      searches.unshift(query);
    }

    saveData("bookSearchHistory", searches.slice(0, 30));
  });

  // Find homepage recommendation section
  const suggestedGrid =
    document.getElementById("suggestedGrid");

  if (!suggestedGrid) return;

  // Default recommended books
  const defaultBooks = [

    {
      title: "Pride and Prejudice",
      author: "Jane Austen",
      genre: "Romance",
      image: "images/pride.jpg"
    },

    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      image: "images/alchemist.jpg"
    },

    {
      title: "Harry Potter and the Sorcerer's Stone",
      author: "J.K. Rowling",
      genre: "Fantasy",
      image: "images/harry-potter.jpg"
    },

    {
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-help",
      image: "images/atomic-habits.jpg"
    },

    {
      title: "The Hound of the Baskervilles",
      author: "Arthur Conan Doyle",
      genre: "Mystery",
      image: "images/hound-baskervilles.jpg"
    },

    {
      title: "Sapiens",
      author: "Yuval Noah Harari",
      genre: "Educational",
      image: "images/sapiens.jpg"
    }
  ];

  // Get saved catalog and user history
  const catalog = getData("bookCatalog");
  const viewed = getData("viewedBooks");
  const searches = getData("bookSearchHistory");

  const genreScores = {};

  // Score genres based on viewed books
  viewed.forEach(function (book) {

    if (book.genre) {
      genreScores[book.genre] =
        (genreScores[book.genre] || 0) + 2;
    }
  });

  // Score genres based on searches
  searches.forEach(function (query) {

    catalog.forEach(function (book) {

      if (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
      ) {

        genreScores[book.genre] =
          (genreScores[book.genre] || 0) + 1;
      }
    });
  });

  // Find user's most explored genre
  const preferredGenre = Object.keys(genreScores).sort(
    (a, b) => genreScores[b] - genreScores[a]
  )[0];

  let suggestions;

  // Select books from preferred genre
  if (preferredGenre) {

    const preferredBooks = catalog.filter(function (book) {

      return (
        book.genre === preferredGenre &&
        !viewed.some(v => v.title === book.title)
      );
    });

    suggestions = preferredBooks.slice(0, 6);

    // Add default books if recommendations are fewer than six
    if (suggestions.length < 6) {

      const extraBooks = defaultBooks.filter(function (book) {

        return (
          !suggestions.some(s => s.title === book.title) &&
          !viewed.some(v => v.title === book.title)
        );
      });

      suggestions = suggestions.concat(
        extraBooks.slice(0, 6 - suggestions.length)
      );
    }

  } else {

    // Show default books if there is no user history
    suggestions = defaultBooks;
  }

  // Display recommended books on homepage
  suggestedGrid.innerHTML = "";

  suggestions.forEach(function (book) {

    const card = document.createElement("div");

    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}"
           onerror="this.style.display='none'">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p class="book-genre">${book.genre}</p>
    `;

    suggestedGrid.appendChild(card);
  });

});
