// Trending books on Home, and search results
const books = {
  "romance.html": [
    ["Pride and Prejudice", "Jane Austen", "pride"],
    ["Jane Eyre", "Charlotte Brontë", "jane-eyre"],
    ["Persuasion", "Jane Austen", "persuation"],
    ["Emma", "Jane Austen", "emma"],
    ["The Love Hypothesis", "Ali Hazelwood", "love-hypothesis"],
    ["The Hating Game", "Sally Thorne", "hating"],
    ["Book Lovers", "Emily Henry", "booklovers"],
    ["To All the Boys I've Loved Before", "Jenny Han", "toalltheboys"],
    ["People We Meet on Vacation", "Emily Henry", "pplwemeet"]
  ],
    "fiction.html": [
    ["To Kill a Mockingbird", "Harper Lee", "tokill"],
    ["The Alchemist", "Paulo Coelho", "alchemist"],
    ["The Kite Runner", "Khaled Hosseini", "kite"],
    ["A Thousand Splendid Suns", "Khaled Hosseini", "suns"],
    ["Little Women", "Louisa May Alcott", "little"],
    ["The Great Gatsby", "F. Scott Fitzgerald", "greatgatsby"],
    ["The Book Thief", "Markus Zusak", "booktheif"],
    ["Life of Pi", "Yann Martel", "pi"],
    ["The Midnight Library", "Matt Haig", "library"],
    ["A Man Called Ove", "Fredrik Backman", "ove"]
  ],
  "Fantasy.html": [
    ["Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "harry-potter"],
    ["The Hobbit", "J.R.R. Tolkien", "the-hobbit"],
    ["Harry Potter and the Chamber of Secrets", "J.K. Rowling", "chamber-secrets"],
    ["A Game of Thrones", "George R.R. Martin", "game-of-thrones"],
    ["The Lion, the Witch and the Wardrobe", "C.S. Lewis", "narnia"],
    ["The Fellowship of the Ring", "J.R.R. Tolkien", "fellowship"],
    ["The Name of the Wind", "Patrick Rothfuss", "name-of-wind"],
    ["The Golden Compass", "Philip Pullman", "golden-compass"],
    ["The Lightning Thief", "Rick Riordan", "lightning-thief"],
    ["Eragon", "Christopher Paolini", "eragon"]
  ],
  "Selfhelp.html": [
    ["Atomic Habits", "James Clear", "atomic-habits"],
    ["The Psychology of Money", "Morgan Housel", "psychology-money"],
    ["Think and Grow Rich", "Napoleon Hill", "think-grow-rich"],
    ["The 7 Habits of Highly Effective People", "Stephen R. Covey", "seven-habits"],
    ["How to Win Friends and Influence People", "Dale Carnegie", "win-friends"],
    ["Deep Work", "Cal Newport", "deep-work"],
    ["The Power of Now", "Eckhart Tolle", "power-of-now"],
    ["Rich Dad Poor Dad", "Robert Kiyosaki", "rich-dad-poor-dad"],
    ["Mindset", "Carol S. Dweck", "mindset"],
    ["Ikigai", "Héctor García and Francesc Miralles", "ikigai"]
  ],
  "Educational.html": [
    ["A Brief History of Time", "Stephen Hawking", "brief-history"],
    ["Cosmos", "Carl Sagan", "cosmos"],
    ["Sapiens", "Yuval Noah Harari", "sapiens"],
    ["The Selfish Gene", "Richard Dawkins", "selfish-gene"],
    ["The Origin of Species", "Charles Darwin", "origin-species"],
    ["A Short History of Nearly Everything", "Bill Bryson", "short-history"],
    ["How to Read a Book", "Mortimer J. Adler", "how-to-read"],
    ["Guns, Germs, and Steel", "Jared Diamond", "guns-germs-steel"],
    ["The Art of Learning", "Josh Waitzkin", "art-of-learning"],
    ["The Body: A Guide for Occupants", "Bill Bryson", "the-body"]
  ],
  "Mystery.html": [
    ["The Hound of the Baskervilles", "Arthur Conan Doyle", "hound-baskervilles"],
    ["And Then There Were None", "Agatha Christie", "and-then-none"],
    ["Murder on the Orient Express", "Agatha Christie", "orient-express"],
    ["The Girl with the Dragon Tattoo", "Stieg Larsson", "dragon-tattoo"],
    ["Gone Girl", "Gillian Flynn", "gone-girl"],
    ["The Da Vinci Code", "Dan Brown", "da-vinci-code"],
    ["The Silent Patient", "Alex Michaelides", "silent-patient"],
    ["The Maltese Falcon", "Dashiell Hammett", "maltese-falcon"],
    ["The Big Sleep", "Raymond Chandler", "big-sleep"],
    ["The Woman in White", "Wilkie Collins", "woman-in-white"]
  ]
};

const allBooks = Object.entries(books).flatMap(([page, list]) =>
  list.map(([title, author, image]) => ({ title, author, image, page })));

function showCards(grid, list) {
  grid.innerHTML = list.map(b => `
    <div class="book-card">
      <img src="images/${b.image}.jpg" alt="${b.title}">
      <h3>${b.title}</h3>
      <p>${b.author}</p>
      <a href="${b.page}" class="btn">View Genre</a>
    </div>`).join("");
}

function searchBooks() {
  const text = document.getElementById("searchInput").value.trim();
  if (text) window.location.href = "search.html?q=" + encodeURIComponent(text);
}

const trending = document.getElementById("trendingGrid");
if (trending) {
  const names = ["The Love Hypothesis", "Atomic Habits", "The Silent Patient",
                 "The Midnight Library", "The Hobbit"];
  showCards(trending, allBooks.filter(b => names.includes(b.title)));
  document.getElementById("searchInput").addEventListener("keydown", e => {
    if (e.key === "Enter") searchBooks();
  });
}

const results = document.getElementById("searchGrid");
if (results) {
  const q = new URLSearchParams(window.location.search).get("q") || "";
  const found = allBooks.filter(b =>
    (b.title + " " + b.author).toLowerCase().includes(q.toLowerCase()));
  showCards(results, found);
  document.getElementById("searchHeading").innerText =
    found.length ? `Results for "${q}"` : `No books found for "${q}"`;
}