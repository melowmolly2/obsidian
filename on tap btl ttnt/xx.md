Đúng. Kỹ thuật này gọi là **Move Ordering** (sắp xếp nước đi) và là yếu tố quyết định hiệu năng của thuật toán cắt tỉa Alpha-Beta.

  

Nếu ở mọi nút đều duyệt được nước đi tốt nhất đầu tiên, độ phức tạp giảm từ $O(b^d)$ xuống mức tối ưu lý thuyết $O(b^{d/2})$, giúp thuật toán tìm kiếm sâu gấp đôi trong cùng thời gian.

  

### Tại sao duyệt con tốt nhất trước lại hiệu quả?

- **Ở nút MAX:** Duyệt nước tốt nhất trước sẽ đẩy cận dưới $\alpha$ lên rất cao ngay lập tức. Khi xét các nhánh anh em tiếp theo, các nhánh yếu ở phía đối thủ (MIN) dễ dàng trả về giá trị $\le \alpha$, gây ra cắt tỉa hàng loạt.
    
- **Ở nút MIN:** Duyệt nước tốt nhất cho đối thủ trước sẽ kéo cận trên $\beta$ xuống rất thấp, khiến các nhánh sau ở phía MAX bị cắt bỏ sớm khi vượt ngưỡng $\beta$.
    

### Các kỹ thuật phổ biến để đoán "con tốt nhất"

Vì chưa duyệt hết cây nên không thể biết chắc nước nào tốt nhất, ta phải dùng heuristic để ước lượng và xếp lên đầu danh sách:

1. **Nước đi từ Transposition Table (TT Move / PV Move):** Nếu thế cờ này từng được duyệt ở độ sâu nông hơn (trong Iterative Deepening), nước đi tốt nhất lưu trong bảng băm luôn được ưu tiên số 1.
    
2. **Nước ăn quân (Captures) – MVV-LVA:** Ưu tiên dùng quân giá trị thấp ăn quân giá trị cao của đối phương (Most Valuable Victim - Least Valuable Attacker), ví dụ lấy Tốt ăn Xe trước khi lấy Hậu ăn Mã.
    
3. **Killer Heuristic:** Lưu lại 1–2 nước không ăn quân nhưng vừa gây ra cắt tỉa $\beta$ ở cùng độ sâu tại các nhánh anh em. Các nước này thường mạnh tương tự ở thế cờ hiện tại.
    
4. **History Heuristic:** Cộng điểm thưởng (thường là $depth^2$) cho cặp `(quân, ô đích)` mỗi khi nước đi đó gây cắt tỉa trong quá trình tìm kiếm, dùng để xếp hạng các nước yên tĩnh (quiet moves) còn lại.

