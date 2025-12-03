import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../models/Book';

const BookForm = ({ bookToEdit, onSuccess, onCancel }) => {
    const isEditing = !!bookToEdit;

    const [book, setBook] = useState({
        id: bookToEdit?.id,
        TieuDe: bookToEdit?.TieuDe || '',
        TacGia: bookToEdit?.TacGia || '',
        NamXuatBan: bookToEdit?.NamXuatBan || 0,
        SoLuongTonKho: bookToEdit?.SoLuongTonKho || 0,
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBook(prev => ({
            ...prev,
            [name]: (name === 'NamXuatBan' || name === 'SoLuongTonKho') ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isEditing) {
                await axios.put(`${API_URL}/${book.id}`, book);
                alert(`Cập nhật sách "${book.TieuDe}" thành công!`);
            } else {
                const { id: _, ...newBook } = book;
                await axios.post(API_URL, newBook);
                alert(`Thêm sách "${book.TieuDe}" thành công!`);
            }

            onSuccess();
        } catch (error) {
            console.error("Lỗi khi lưu sách:", error.response?.data || error.message);
            alert(`Đã xảy ra lỗi khi ${isEditing ? 'cập nhật' : 'thêm mới'} sách.`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-container">
            <h3>{isEditing ? 'Sửa Thông Tin Sách' : 'Thêm Sách Mới'}</h3>

            <div className="mb-3">
                <label htmlFor="TieuDe" className="form-label">Tiêu đề:</label>
                <input type="text" id="TieuDe" name="TieuDe" value={book.TieuDe} onChange={handleChange} required className="form-control" />
            </div>

            <div className="mb-3">
                <label htmlFor="TacGia" className="form-label">Tác giả:</label>
                <input type="text" id="TacGia" name="TacGia" value={book.TacGia} onChange={handleChange} required className="form-control" />
            </div>

            <div className="mb-3">
                <label htmlFor="NamXuatBan" className="form-label">Năm xuất bản:</label>
                <input type="number" id="NamXuatBan" name="NamXuatBan" value={book.NamXuatBan || ''} onChange={handleChange} required className="form-control" />
            </div>

            <div className="mb-3">
                <label htmlFor="SoLuongTonKho" className="form-label">Tồn kho:</label>
                <input type="number" id="SoLuongTonKho" name="SoLuongTonKho" value={book.SoLuongTonKho || ''} onChange={handleChange} required className="form-control" />
            </div>

            <div className="d-flex justify-content-end">
                <button type="button" onClick={onCancel} className="btn btn-secondary me-2" disabled={isLoading}>
                    Hủy
                </button>
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Đang xử lý...' : isEditing ? 'Cập nhật' : 'Thêm Sách'}
                </button>
            </div>
        </form>
    );
};

export default BookForm;