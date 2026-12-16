---
tags:
  - moc
  - ltnc
  - java
  - oop
  - uet
course: Lập trình nâng cao (INT2204 / CS2043 - VNU-UET)
---

# MOC — Lập trình nâng cao (Java & OOP)

> [!abstract] Tổng quan môn học
> Môn **Lập trình nâng cao** (`INT2204` / `CS2043` — VNU-UET) xây dựng nền tảng **lập trình hướng đối tượng hiện đại với Java** và kỹ thuật phần mềm thực chiến: từ **cơ chế JVM, 4 tính chất OOP, Generics, Collections, Ngoại lệ & I/O**, đến **Design Patterns, kiến trúc MVC, Đa luồng (Concurrency), Lập trình mạng (Socket), Unit Testing (JUnit), Refactoring** và **tự động hóa build với Maven**.

---

## 🗺️ Bản đồ liên kết kiến thức (Knowledge Graph)

```mermaid
flowchart TD
    Root["Lập trình nâng cao (Java / OOP)"] --> P1["Phần I: Nền tảng Java & OOP"]
    Root --> P2["Phần II: Cấu trúc dữ liệu, I/O & Kiến trúc"]
    Root --> P3["Phần III: Hệ thống, Chất lượng & Ôn thi"]

    P1 --> W1["[[1. Hệ sinh thái Java & Tư duy hướng đối tượng]]"]
    P1 --> W2["[[2. Thêm về Java]]"]
    P1 --> W3["[[3. Thừa kế và Đa hình]]"]
    P1 --> W4["[[4. Lớp trừu tượng, Giao diện, Lập trình tổng quát]]"]

    P2 --> W51["[[5.1 Cấu trúc dữ liệu trong Java]]"]
    P2 --> W52["[[5.2 Xử lý ngoại lệ Luồng vào - ra]]"]
    P2 --> W6["[[6.1 Mẫu thiết kế]] & [[6.2 Mẫu thiết kế (tiếp)]]"]
    P2 --> MVC["[[Mô hình MVC]] / [[Tự học - Mô hình MVC]]"]
    P2 --> UML["[[uml diagram]]"]

    P3 --> W7["[[7 Đa luồng]]"]
    P3 --> NET["[[Lập trình mạng]] / [[Tự học - Lập trình mạng]]"]
    P3 --> W8["[[8.1 Unit Testing and Test Automation]] & [[8.2 Tái cấu trúc mã nguồn]]"]
    P3 --> W9["[[9 Tích hợp và triển khai]]"]
    P3 --> EXAM["[[Đề thi mẫu]]"]
```

---

## 📚 Hệ thống ghi chú theo tuần & chuyên đề

### Phần I — Nền tảng Java & Tư duy hướng đối tượng (Tuần 1–4)
1. **[[1. Hệ sinh thái Java & Tư duy hướng đối tượng]]** *(Tuần 1)*
   - Lịch sử Java, cơ chế biên dịch sang Bytecode và máy ảo **JVM** (JRE vs JDK).
   - Tư duy hướng đối tượng (Class, Object, State, Behavior) và các loại ứng dụng Java.
2. **[[2. Thêm về Java]]** *(Tuần 2)*
   - Cấu trúc chương trình Java, đóng gói (`package`, `import`), kiểm soát truy cập (`private`, default, `protected`, `public`).
   - Từ khóa `this`, `static`, `final` và nạp chồng phương thức (*Method Overloading*).
3. **[[3. Thừa kế và Đa hình]]** *(Tuần 3)*
   - Tái sử dụng mã nguồn: Hợp thành (*Composition — has-a*) vs Kế thừa (*Inheritance — is-a*).
   - Ghi đè phương thức (*Method Overriding*), từ khóa `super`, ép kiểu *Upcasting / Downcasting*, toán tử `instanceof` và liên kết động (*Dynamic Binding*).
4. **[[4. Lớp trừu tượng, Giao diện, Lập trình tổng quát]]** *(Tuần 4)*
   - So sánh `abstract class` và `interface` (kể cả `default` / `static` methods).
   - Lập trình tổng quát (**Generics**): lớp/phương thức generic, ràng buộc kiểu (`extends`, `super`), ký tự đại diện (*Wildcard `?`*) và *Type Erasure*.

### Phần II — Cấu trúc dữ liệu, Ngoại lệ, I/O & Kiến trúc phần mềm (Tuần 5–6)
5. **[[5.1 Cấu trúc dữ liệu trong Java]]** *(Tuần 5.1)*
   - Lớp gốc `Object` (`equals`, `hashCode`, `toString`), các lớp *Wrapper* (`Integer`, `Double`...) và *Autoboxing / Unboxing*.
   - **Java Collections Framework**: `List` (`ArrayList`, `LinkedList`), `Set` (`HashSet`, `TreeSet`), `Map` (`HashMap`, `TreeMap`), `Queue` / `PriorityQueue`, `Iterator` và bộ so sánh `Comparable` / `Comparator`.
6. **[[5.2 Xử lý ngoại lệ Luồng vào - ra]]** *(Tuần 5.2)*
   - Phân cấp ngoại lệ (`Throwable`, `Error`, *Checked Exception* vs *Unchecked / RuntimeException*), khối `try – catch – finally`, `try-with-resources`, `throw` và `throws`.
   - **Java I/O Streams**: luồng byte (`InputStream` / `OutputStream`), luồng ký tự (`Reader` / `Writer`), `BufferedReader` / `BufferedWriter` và tuần tự hóa đối tượng (*Serialization*).
7. **[[6.1 Mẫu thiết kế]]** & **[[6.2 Mẫu thiết kế (tiếp)]]** *(Tuần 6)*
   - **Nhóm khởi tạo (Creational):** *Singleton*, *Factory Method*, *Abstract Factory*.
   - **Nhóm cấu trúc (Structural):** *Composite*, *Decorator*, *Proxy*.
   - **Nhóm hành vi (Behavioral):** *Strategy*, *Observer*, *Template Method*...
8. **Kiến trúc ứng dụng & Biểu đồ thiết kế:**
   - **[[Mô hình MVC]]** & **[[Tự học - Mô hình MVC]]** — Tách biệt *Model – View – Controller*, luồng cập nhật dữ liệu và lưu trữ trạng thái.
   - **[[uml diagram]]** — Ký hiệu phạm vi truy cập (`+`, `-`, `#`, `~`), hướng tham số và các quan hệ lớp (*Association, Aggregation, Composition, Inheritance, Realization, Dependency*).

### Phần III — Đa luồng, Lập trình mạng, Kiểm thử & Triển khai (Tuần 7–9)
9. **[[7 Đa luồng]]** *(Tuần 7)*
   - Tiến trình (*Process*) vs Luồng (*Thread*), vòng đời luồng, tạo luồng bằng `Thread` và `Runnable` / `Callable`.
   - Đồng bộ hóa (*Synchronization*): `synchronized`, khóa nội tại (*Intrinsic Lock*), điều kiện tranh đua (*Race Condition*), *Deadlock* và phối hợp luồng (`wait`, `notify`, `notifyAll`).
10. **[[Lập trình mạng]]** & **[[Tự học - Lập trình mạng]]**
    - Mô hình Client–Server qua TCP/IP: địa chỉ IP, cổng (*Port*), `ServerSocket` và `Socket`, trao đổi luồng dữ liệu hai chiều và xử lý đa kết nối.
11. **[[8.1 Unit Testing and Test Automation]]** & **[[8.2 Tái cấu trúc mã nguồn]]** *(Tuần 8)*
    - **Unit Testing:** các cấp độ kiểm thử, cấu trúc *Test Case* (*Arrange – Act – Assert*), tự động hóa kiểm thử với **JUnit**.
    - **Refactoring:** nhận diện *Code Smells* (hàm quá dài, lớp quá lớn, mã trùng lặp...) và các kỹ thuật tái cấu trúc an toàn giữ nguyên hành vi.
12. **[[9 Tích hợp và triển khai]]** *(Tuần 9)*
    - Giải quyết bài toán *"Works on My Machine"*, cấu trúc dự án chuẩn và quản lý vòng đời / thư viện phụ thuộc với **Apache Maven** (`pom.xml`, `compile`, `test`, `package`).

---

## 🎯 Luyện đề & Checklist ôn thi

* **Ngân hàng đề luyện tập:** **[[Đề thi mẫu]]** *(tổng hợp câu hỏi trắc nghiệm đọc hiểu mã nguồn Java + bài tập lập trình OOP / Generics / Design Patterns)*.

| Giai đoạn | Trọng tâm ôn tập | Ghi chú liên quan | Tiến độ |
| :--- | :--- | :--- | :---: |
| **Giai đoạn 1: OOP & Core Java** | Tính đa hình động, `abstract`/`interface`, Generics, `equals`/`hashCode`, Collections, Checked vs Unchecked Exception | [[3. Thừa kế và Đa hình]], [[4. Lớp trừu tượng, Giao diện, Lập trình tổng quát]], [[5.1 Cấu trúc dữ liệu trong Java]], [[5.2 Xử lý ngoại lệ Luồng vào - ra]] | - [ ] Hoàn thành |
| **Giai đoạn 2: Thiết kế & Kiến trúc** | Phân biệt các Design Patterns (Singleton, Factory, Composite, Decorator, Strategy, Observer), đọc/vẽ UML & MVC | [[6.1 Mẫu thiết kế]], [[6.2 Mẫu thiết kế (tiếp)]], [[Mô hình MVC]], [[uml diagram]] | - [ ] Hoàn thành |
| **Giai đoạn 3: Hệ thống & Thực chiến** | Race condition / `synchronized`, Socket Client-Server, JUnit, Refactoring, Maven và giải trọn bộ đề mẫu | [[7 Đa luồng]], [[Lập trình mạng]], [[8.1 Unit Testing and Test Automation]], [[8.2 Tái cấu trúc mã nguồn]], [[9 Tích hợp và triển khai]], [[Đề thi mẫu]] | - [ ] Hoàn thành |
