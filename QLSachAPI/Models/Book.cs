namespace QLSachAPI.Models
{
    public class Book
    {
        public int Id { get; set; }
        public string TieuDe { get; set; } = string.Empty;
        public string TacGia { get; set; } = string.Empty;
        public int NamXuatBan { get; set; }
        public int SoLuongTonKho { get; set; }
    }
}
