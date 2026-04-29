const myLibrary = [];

class Book {
    constructor(title, author, pages, isRead, id){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isRead = isRead;
        this.id = id;
    }
}

function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead, crypto.randomUUID());
    myLibrary.push(newBook);
}

function removeBookFromLibrary(id) {
    const bookIndex = myLibrary.findIndex(book => book.id === id);
    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
    }
}

function addBookCard(book) {
    const cardContainer = document.getElementById('card-container');

    const card = document.createElement('div');
    card.classList.add('book-card');
    card.setAttribute('data-id', book.id);

    const title = document.createElement('h2');
    title.textContent = book.title;
    card.appendChild(title);

    const author = document.createElement('p');
    author.textContent = `Author: ${book.author}`;
    card.appendChild(author);

    const pages = document.createElement('p');
    pages.textContent = `Pages: ${book.pages}`;
    card.appendChild(pages);

    const isRead = document.createElement('p');
    isRead.textContent = `Read: ${book.isRead ? 'Yes' : 'No'}`;
    card.appendChild(isRead);

    const isReadButton = document.createElement('button');
    isReadButton.textContent = 'Toggle Read Status';
    isReadButton.addEventListener('click', () => {
        book.isRead = !book.isRead;
        isRead.textContent = `Read: ${book.isRead ? 'Yes' : 'No'}`;
    });
    card.appendChild(isReadButton);

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove Book';
    removeButton.addEventListener('click', () => {
        removeBookFromLibrary(book.id);
        card.remove();
    });
    card.appendChild(removeButton);

    cardContainer.appendChild(card);
}

const addBookButton = document.getElementById('add-book-button');
addBookButton.addEventListener('click', () => {
    const dialog = document.createElement('dialog');
    dialog.innerHTML = `
        <form method="dialog">
            <label>Title: <input type="text" id="book-title" required></label><br>
            <label>Author: <input type="text" id="book-author" required></label><br>
            <label>Pages: <input type="number" id="book-pages" required></label><br>
            <label>Read: <input type="checkbox" id="book-is-read"></label><br>
            <menu>
                <button value="cancel" class="cancel">Cancel</button>
                <button value="confirm">Add Book</button>
            </menu>
        </form>
    `;
    document.body.appendChild(dialog);
    dialog.showModal();

    const cancel = dialog.querySelector('.cancel');
    cancel.addEventListener('click', () => {
        dialog.close();
        dialog.remove();
    });
});

// Alternative way to handle form submission
document.body.addEventListener('submit', (event) => {
    if (event.target.closest('dialog')) {
        event.preventDefault();
        const dialog = event.target.closest('dialog');
        const title = document.getElementById('book-title').value;
        const author = document.getElementById('book-author').value;
        const pages = parseInt(document.getElementById('book-pages').value, 10);
        const isRead = document.getElementById('book-is-read').checked;
        console.log(myLibrary);

    if (title && author && !isNaN(pages)) {
        addBookToLibrary(title, author, pages, isRead);
        addBookCard(myLibrary[myLibrary.length - 1]);
    } else {
        alert('Invalid input. Please try again.');
    }
}});

// Initial sample books

addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
addBookToLibrary('1984', 'George Orwell', 328, false);

myLibrary.forEach(book => addBookCard(book));