import React from 'react';
import BookList from './components/BookList';

function App() {
    return (
        <div className="container mt-4">
            <header className="mb-4 text-center">
                <h1 className="text-primary"> Hệ Thống Quản Lý Sách</h1>
            </header>

            <main>
                <BookList />
            </main>

            <footer className="mt-5 border-top pt-3 text-center text-muted">
                <p>© 2025 Quản Lý Sách App</p>
            </footer>
        </div>
    );
}

export default App;