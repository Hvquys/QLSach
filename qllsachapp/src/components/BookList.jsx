import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookForm from './BookForm';
import { API_URL } from '../models/Book';

const BookList = () => {
    const [books, setBooks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState(null);

    const fetchBooks = async () => {
        try {
            const response = await axios.get(API_URL);
            if (Array.isArray(response.data)) {
                setBooks(response.data);
            } else {
                console.error("Dữ liệu API không phải mảng:", response.data);
                setBooks([]);
            }
        } catch (error) {
            console.error("Lỗi khi tải sách:", error);
            alert("Không thể kết nối đến API Backend.");
        }
    };

    useEffect(() => {
        const loadData = async () => {
            await fetchBooks();
        };

        loadData();

    }, []); 

    const handleDelete = async (id) => {
        if (!id || !window.confirm("Bạn có chắc chắn muốn xóa cuốn sách này không?")) return;

        try {
            await axios.delete(`${API_URL}/${id}`);
            alert("Xóa sách thành công!");
            fetchBooks();
        } catch (error) {
            console.error("Lỗi khi xóa sách:", error);
            alert("Không thể xóa sách.");
        }
    };

    const handleFormSuccess = () => {
        setIsModalOpen(false);
        setEditingBook(null);
        fetchBooks();
    };

    const handleEdit = (book) => {
        setEditingBook(book);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingBook(null);
        setIsModalOpen(true);
    };

    return (
        <div className="p-3 bg-light border rounded shadow-sm">
            <h3 className="mb-4 text-primary"> Danh Sách Sách</h3>
            <button onClick={handleAddNew} className="btn btn-success mb-4">
                + Thêm Sách Mới
            </button>

            {isModalOpen && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg"> 
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingBook ? 'Sửa Thông Tin Sách' : 'Thêm Sách Mới'}
                                </h5>
                                <button type="button" className="btn-close" onClick={() => setIsModalOpen(false)}></button>
                            </div>

                            <div className="modal-body">
                                <BookForm
                                    bookToEdit={editingBook}
                                    onSuccess={handleFormSuccess}
                                    onCancel={() => setIsModalOpen(false)}
                                />
                            </div>


                        </div>
                    </div>
                </div>
            )}

            <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered"> 
                    <thead className="table-dark">
                        <tr>
                            <th>Tiêu đề</th>
                            <th>Tác giả</th>
                            <th>Năm XB</th>
                            <th>Tồn Kho</th>
                            <th style={{ width: '150px' }}>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(books) && books.length > 0 ? (
                            books.map(book => (
                                <tr key={book.id}>
                                    <td>{book.tieuDe}</td>
                                    <td>{book.tacGia}</td>
                                    <td>{book.namXuatBan}</td>
                                    <td>{book.soLuongTonKho}</td>
                                    <td>
                                        <button onClick={() => handleEdit(book)} className="btn btn-warning btn-sm me-2">
                                            Sửa
                                        </button>
                                        <button onClick={() => handleDelete(book.id)} className="btn btn-danger btn-sm">
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center text-muted">
                                    {Array.isArray(books) && books.length === 0 ? "Không tìm thấy sách nào. Vui lòng thêm mới." : "Đang tải dữ liệu..."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookList;