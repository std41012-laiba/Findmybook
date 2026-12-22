// ======================================
// FINDMYBOOK - JAVASCRIPT FUNCTIONALITY
// ======================================
document.addEventListener("DOMContentLoaded", function () {
const bookCards = document.querySelectorAll(".book-card");
// SEARCH BAR
const searchBox = document.createElement("input");
searchBox.type = "text";
searchBox.placeholder = "Search books by title or author...";
searchBox.style.width = "100%";
searchBox.style.padding = "12px";
searchBox.style.marginBottom = "25px";
searchBox.style.border = "1px solid #ccc";
searchBox.style.borderRadius = "8px";
searchBox.style.fontSize = "16px";
const container = document.querySelector(".container");
const bookGrid = document.querySelector(".book-grid");
if (!container || !bookGrid) return;
container.insertBefore(searchBox, bookGrid);
// SEARCH BY TITLE OR AUTHOR
searchBox.addEventListener("input", function () {
const searchText = searchBox.value.toLowerCase();
bookCards.forEach(function (card) {
const title = card.querySelector("h3").innerText.toLowerCase();
const author = card.querySelectorAll("p")[0].innerText.toLowerCase();
if (title.includes(searchText) || author.includes(searchText)) {
card.style.display = "";
} else {
card.style.display = "none";
}
});
});
// ADD BUTTONS TO EACH BOOK
bookCards.forEach(function (card) {
const title = card.querySelector("h3").innerText;
const author = card.querySelectorAll("p")[0].innerText;
const description = card.querySelectorAll("p")[1].innerText;
const image = card.querySelector("img").getAttribute("src");
const genre = document.querySelector(".genre-banner h2").innerText;
const buttons = document.createElement("div");
buttons.style.marginTop = "12px";
// FAVORITE BUTTON
const favoriteButton = document.createElement("button");
favoriteButton.innerText = "♡ Add to Favorites";
// WISHLIST BUTTON
const wishlistButton = document.createElement("button");
wishlistButton.innerText = "Add to Wishlist";
// DETAILS BUTTON
const detailsButton = document.createElement("button");
detailsButton.innerText = "View Details";
[favoriteButton, wishlistButton, detailsButton].forEach(function(button) {
button.style.padding = "9px";
button.style.margin = "4px";
button.style.cursor = "pointer";
button.style.borderRadius = "5px";
button.style.border = "1px solid #ccc";
});
// SAVE FAVORITES
function getSaved(key) {
return JSON.parse(localStorage.getItem(key) || "[]");
}
function saveBook(key) {
let saved = getSaved(key);
const exists = saved.some(book => book.title === title);
if (exists) {
 saved = saved.filter(book => book.title !== title);
} else {
 saved.push({
title: title,
author: author,
genre: genre,
image: image,
description: description
});
}
localStorage.setItem(key, JSON.stringify(saved));
return !exists;
}
if (getSaved("favoriteBooks").some(book => book.title === title)) {
 favoriteButton.innerText = "♥ Remove Favorite";
}
favoriteButton.addEventListener("click", function () {
const added = saveBook("favoriteBooks");
favoriteButton.innerText = added
 ? "♥ Remove Favorite"
: "♡ Add to Favorites";
alert(added ? "Book added to Favorites!" : "Removed from Favorites!");
});
if (getSaved("wishlistBooks").some(book => book.title === title)) {
 wishlistButton.innerText = "Remove from Wishlist";
}
wishlistButton.addEventListener("click", function () {
const added = saveBook("wishlistBooks");
wishlistButton.innerText = added
? "Remove from Wishlist"
: "Add to Wishlist";
alert(added ? "Book added to Wishlist!" : "Removed from Wishlist!");
});
// BOOK DETAILS
detailsButton.addEventListener("click", function () {
alert(
"BOOK DETAILS\n\n" +
"Title: " + title + "\n" +
"Author: " + author + "\n" +
"Genre: " + genre + "\n" +
"Description: " + description
);
});
// RATING AND REVIEW
const reviewButton = document.createElement("button");
reviewButton.innerText = "Rate & Review";
reviewButton.style.padding = "9px";
reviewButton.style.margin = "4px";
reviewButton.style.cursor = "pointer";
reviewButton.addEventListener("click", function () {
const rating = prompt("Rate this book from 1 to 5 stars:");
if (rating === null) return;
const stars = Number(rating);
if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
alert("Please enter a rating from 1 to 5.");
return;
}
const review = prompt("Write your review:");
if (review === null || review.trim() === "") {
alert("Please write a review.");
return;
}
let reviews = getSaved("bookReviews");
reviews.push({
title: title,
rating: stars,
review: review.trim()
});
localStorage.setItem("bookReviews", JSON.stringify(reviews));
alert("Thank you! Your rating and review have been saved.");
});
buttons.appendChild(favoriteButton);
buttons.appendChild(wishlistButton);
buttons.appendChild(detailsButton);
buttons.appendChild(reviewButton);
card.appendChild(buttons);
});
});