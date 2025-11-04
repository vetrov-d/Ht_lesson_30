"use strict";

// Глобальные переменные
let allBooks = []; // Все книги
let filteredBooks = []; // Отфильтрованные книги
let currentFilters = {}; // Текущие фильтры

// Глобальная функция для отладки
window.testFunction = function() {
    console.log('Script is loaded and working!');
    console.log('All books:', allBooks);
    console.log('Current filters:', currentFilters);
};


// Глобальные функции для фильтрации
window.applyFilters = function() {
    console.log('applyFilters called');

    const filters = {
        author: document.getElementById('filter_author').value.toLowerCase().trim(),
        genre: document.getElementById('filter_genre').value.toLowerCase().trim(),
        minPrice: document.getElementById('filter_min_price').value ? parseFloat(document.getElementById('filter_min_price').value) : null,
        maxPrice: document.getElementById('filter_max_price').value ? parseFloat(document.getElementById('filter_max_price').value) : null,
        dateFrom: document.getElementById('filter_date_from').value,
        dateTo: document.getElementById('filter_date_to').value
};

    console.log('Filters from form:', filters);

  // Сохраняем фильтры
    currentFilters = filters;


    // Применяем фильтры
    applyFiltersDirectly();
};

window.clearFilters = function() {
    document.getElementById('filter_author').value = '';
    document.getElementById('filter_genre').value = '';
    document.getElementById('filter_min_price').value = '';
    document.getElementById('filter_max_price').value = '';
    document.getElementById('filter_date_from').value = '';
    document.getElementById('filter_date_to').value = '';
    
    currentFilters = {};
    
    // Показываем все книги
    if (allBooks.length > 0) {
        populateBooksTable(allBooks);
        showNotification('Filters cleared', 'info');
    }
};

// Глобальная функция для применения фильтров
function applyFiltersDirectly() {

    console.log('applyFiltersDirectly called');
    console.log('All books count:', allBooks.length);
    console.log('Current filters:', currentFilters);

    if (allBooks.length === 0) {
        console.log('No books to filter');
        showNotification('No books available to filter', 'warning');
        return;
    }

    // Проверяем, есть ли активные фильтры
    const hasActiveFilters = Object.values(currentFilters).some(value => 
        value !== '' && value !== null && value !== undefined
    );

    if (!hasActiveFilters) {
        console.log('No active filters, showing all books');
        populateBooksTable(allBooks);
        showNotification('Showing all books', 'info');
        return;
    }
    
    filteredBooks = allBooks.filter(book => {
       
        console.log('Checking book:', book);
        let passesFilter = true;

        // Фильтр по автору
        if (currentFilters.author && currentFilters.author !== '') {
            const authorMatch = book.author && book.author.toLowerCase().includes(currentFilters.author);
            console.log(`Author filter: ${book.author} includes ${currentFilters.author}?`, authorMatch);
            if (!authorMatch) {
                passesFilter = false;
            }
        }

        // Фильтр по жанру
        if (passesFilter && currentFilters.genre && currentFilters.genre !== '') {
            const genreMatch = book.genre && book.genre.toLowerCase().includes(currentFilters.genre);
            console.log(`Genre filter: ${book.genre} includes ${currentFilters.genre}?`, genreMatch);
            if (!genreMatch) {
                passesFilter = false;
            }
        }

        // Фильтр по минимальной цене
        if (passesFilter && currentFilters.minPrice !== null) {
            const priceMatch = book.price >= currentFilters.minPrice;
            console.log(`Min price filter: ${book.price} >= ${currentFilters.minPrice}?`, priceMatch);
            if (!priceMatch) {
                passesFilter = false;
            }
        }

        // Фильтр по максимальной цене
        if (passesFilter && currentFilters.maxPrice !== null) {
            const priceMatch = book.price <= currentFilters.maxPrice;
            console.log(`Max price filter: ${book.price} <= ${currentFilters.maxPrice}?`, priceMatch);
            if (!priceMatch) {
                passesFilter = false;
            }
        }

        // Фильтр по дате от
        if (passesFilter && currentFilters.dateFrom) {
            const dateMatch = book.date_issue >= currentFilters.dateFrom;
            console.log(`Date from filter: ${book.date_issue} >= ${currentFilters.dateFrom}?`, dateMatch);
            if (!dateMatch) {
                passesFilter = false;
            }
        }

        // Фильтр по дате до
        if (passesFilter && currentFilters.dateTo) {
            const dateMatch = book.date_issue <= currentFilters.dateTo;
            console.log(`Date to filter: ${book.date_issue} <= ${currentFilters.dateTo}?`, dateMatch);
            if (!dateMatch) {
                passesFilter = false;
            }
        }

        console.log(`Book ${book.id} passes all filters:`, passesFilter);
        return passesFilter;
    });

    console.log('Filtered books:', filteredBooks);
    populateBooksTable(filteredBooks);
    showNotification(`Found ${filteredBooks.length} books matching filters`, 'info');
}

// Глобальная функция для заполнения таблицы
function populateBooksTable(books) {
    console.log('populateBooksTable called with:', books);

    const tbody = document.querySelector('#books-table tbody');
    if (!tbody) {
        console.error('Table body not found!');
        return;
    }
    
    tbody.innerHTML = ''; // Очистка существующих строк

    if (!books || books.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No books found</td></tr>';
        console.log('No books to display');
        return;
    }

    books.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${book.id}</td>
            <td>${book.book_name}</td>
            <td>${book.author}</td>
            <td>${book.genre}</td>
            <td>${book.date_issue}</td>
            <td>$${book.price.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${book.id}">
                    Delete
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Глобальная функция для показа уведомлений
function showNotification(message, type = 'info') {
    console.log(`Notification: ${message} (${type})`);

    // Удаляем существующие уведомления
    const existingNotifications = document.querySelectorAll('.alert.position-fixed');
    existingNotifications.forEach(notification => notification.remove());

    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 1050; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="close" data-dismiss="alert">
            <span>&times;</span>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматически удаляем уведомление через 3 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}


document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing application...');

    // Добавляем тестовые данные если API не работает
    setTimeout(() => {
        if (allBooks.length === 0) {
            console.log('No books loaded from API, adding test data');
            addTestData();
        }
    }, 2000);

    fetchBooks();

    // Обработка формы создания книги
    const createForm = document.getElementById('create-book-form');
    createForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const book = {
            book_name: document.getElementById('book_name').value,
            author: document.getElementById('author').value,
            genre: document.getElementById('genre').value,
            date_issue: document.getElementById('date_issue').value,
            price: parseFloat(document.getElementById('price').value),
        };

        try {
            const response = await fetch('/api/books/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(book),
            });

            if (response.ok) {
                const newBook = await response.json();
                alert(`Book created: ${newBook.book_name} by ${newBook.author}`);
                createForm.reset();
                fetchBooks();
            } else {
                const error = await response.json();
                alert(`Error: ${error.detail}`);
            }
        } catch (error) {
            console.error('Error creating book:', error);
        }
    });

    // Обработка формы просмотра книги по ID
    const viewForm = document.getElementById('view-book-form');
    viewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bookId = document.getElementById('view_book_id').value;

        try {
            const response = await fetch(`/api/books/${bookId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const resultDiv = document.getElementById('view-book-result');
            if (response.ok) {
                const book = await response.json();
                resultDiv.innerHTML = `
                    <h4>Book Details:</h4>
                    <p><strong>ID:</strong> ${book.id}</p>
                    <p><strong>Name:</strong> ${book.book_name}</p>
                    <p><strong>Author:</strong> ${book.author}</p>
                    <p><strong>Genre:</strong> ${book.genre}</p>
                    <p><strong>Date of Issue:</strong> ${book.date_issue}</p>
                    <p><strong>Price:</strong> $${book.price.toFixed(2)}</p>
                `;
            } else {
                const error = await response.json();
                resultDiv.innerHTML = `<p class="text-danger">Error: ${error.detail}</p>`;
            }
        } catch (error) {
            console.error('Error fetching book:', error);
        }
    });

    // Обработка формы обновления книги
    const updateForm = document.getElementById('update-book-form');
    updateForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bookId = document.getElementById('update_book_id').value;
        const book = {
            book_name: document.getElementById('update_book_name').value,
            author: document.getElementById('update_author').value,
            genre: document.getElementById('update_genre').value,
            date_issue: document.getElementById('update_date_issue').value,
            price: parseFloat(document.getElementById('update_price').value),
        };

        // Удаление пустых полей для частичного обновления
        Object.keys(book).forEach(key => {
            if (!book[key]) {
                delete book[key];
            }
        });

        try {
            // Сначала получаем существующие данные книги
            const existingResponse = await fetch(`/api/books/${bookId}`);
            if (!existingResponse.ok) {
                const error = await existingResponse.json();
                alert(`Error: ${error.detail}`);
                return;
            }
            const existingBook = await existingResponse.json();

            // Объединяем существующие данные с новыми
            const updatedBook = {
                book_name: book.book_name || existingBook.book_name,
                author: book.author || existingBook.author,
                genre: book.genre || existingBook.genre,
                date_issue: book.date_issue || existingBook.date_issue,
                price: book.price || existingBook.price,
            };

            const response = await fetch(`/api/books/${bookId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedBook),
            });

            if (response.ok) {
                const updated = await response.json();
                alert(`Book updated: ${updated.book_name} by ${updated.author}`);
                updateForm.reset();
                fetchBooks();
            } else {
                const error = await response.json();
                alert(`Error: ${error.detail}`);
            }
        } catch (error) {
            console.error('Error updating book:', error);
        }
    });

    // Обработка формы удаления книги
    const deleteForm = document.getElementById('delete-book-form');
    deleteForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bookId = document.getElementById('delete_book_id').value;

        if (!confirm(`Are you sure you want to delete book ID ${bookId}?`)) {
            return;
        }

        try {
            const response = await fetch(`/api/books/${bookId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const deletedBook = await response.json();
                alert(`Book deleted: ${deletedBook.book_name} by ${deletedBook.author}`);
                deleteForm.reset();
                fetchBooks();
            } else {
                const error = await response.json();
                alert(`Error: ${error.detail}`);
            }
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    });

    // Функция для загрузки и отображения всех книг
    async function fetchBooks() {
        try {
            console.log('Fetching books from API...');
            const response = await fetch('/api/books/', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                 allBooks = await response.json();
                console.log('Books loaded from API:', allBooks);
                // Применяем текущие фильтры после загрузки
                if (Object.keys(currentFilters).length > 0) {
                    applyFiltersDirectly();
                } else {
                    populateBooksTable(allBooks);
                }
            } else {
                console.error('Error fetching books from API:', response.status);
                // Если API не работает, добавляем тестовые данные
                addTestData();
            }
        } catch (error) {
            console.error('Error fetching books:', error);
            // Если API не работает, добавляем тестовые данные
            addTestData();
        }
    }


    // Функция для заполнения таблицы книг
    function populateBooksTable(books) {
        const tbody = document.querySelector('#books-table tbody');
        tbody.innerHTML = ''; // Очистка существующих строк

        if (books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6">No books found</td></tr>';
            return;
        }

        books.forEach(book => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${book.id}</td>
                <td>${book.book_name}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td>${book.date_issue}</td>
                <td>$${book.price.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${book.id}">
                        Delete
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    
    
    // Делегирование событий для кнопок удаления
    document.getElementById('books-table').addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            deleteBookFromTable(id);
        }
    });
    
    // Функция для удаления книги из таблицы (отправляет запрос на сервер)
    async function deleteBookFromTable(id) {
        console.log('Delete button clicked for ID:', id);

        if (!confirm('Are you sure you want to delete this book?')) {
            return;
        }

        try {
            const response = await fetch(`/api/books/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const deletedBook = await response.json();
                alert(`Book deleted: ${deletedBook.book_name} by ${deletedBook.author}`);
                fetchBooks(); // Перезагружаем список книг
            } else {
                const error = await response.json();
                alert(`Error: ${error.detail}`);
            }
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    }
});
