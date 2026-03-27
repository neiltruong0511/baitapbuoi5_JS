//B1: DOM tới các thẻ trên HTML: input, button
// Dùng object document để hạn chế nhiều biến, đẹp code

const element = {
    form: document.getElementById('formXetTuyen'),
    inputDiemChuan: document.getElementById('diemChuan'),
    inputDiem1: document.getElementById('diemMon1'),
    inputDiem2: document.getElementById('diemMon2'),
    inputDiem3: document.getElementById('diemMon3'),
    khuVuc: document.getElementById("khuVuc"),  
    doiTuong: document.getElementById("doiTuong"),
    btntinhDiem: document.getElementById("btntinhDiem"),
    errorDiem1: document.getElementById("errorDiem1"),
    errorDiem2: document.getElementById("errorDiem2"),
    errorDiem3: document.getElementById("errorDiem3"),
    errorDiemChuan: document.getElementById("errorDiemChuan")
}

//Tạo object để lưu điểm ưu tiên khu vực và đối tượng
const DIEM_UU_TIEN_KHU_VUC = {
    A: 2,
    B: 1,
    C: 0.5
}
const DIEM_UU_TIEN_DOI_TUONG = {
    1: 2.5,
    2: 1.5,
    3: 1
}

// Tách hàm validation ra một hàm riêng để code sạch hơn
const validationInput = (diemChuan, diem1, diem2, diem3) => {
    if(isNaN(diemChuan) || isNaN(diem1) || isNaN(diem2) || isNaN(diem3)){
        alert("Vui lòng nhập số vào tất cả các trường điểm")
        return
    }
    // range điểm chuẩn và điểm trung bình môn phải từ 0 đến 30
    if (diemChuan < 0 || diemChuan > 30){
        // alert("Điểm chuẩn phải từ 0 đến 30")
        element.errorDiemChuan.innerText = "Điểm chuẩn phải từ 0 đến 30"
        // Do thẻ p đang có class là hidden nên remove class hidden đi để hiển thị lỗi
        element.errorDiemChuan.classList.remove("hidden")
        return
    }
    if (diem1 < 0 || diem1 > 10){
        // alert("Điểm môn 1 phải từ 0 đến 10")
        element.errorDiem1.innerText = "Điểm chuẩn phải từ 0 đến 10"
        element.errorDiem1.classList.remove("hidden")
        return
    }
    if (diem2 < 0 || diem2 > 10){
        // alert("Điểm môn 2 phải từ 0 đến 10")
        element.errorDiem2.innerText = "Điểm chuẩn phải từ 0 đến 10"
        element.errorDiem2.classList.remove("hidden")
        return
    }
    if (diem3 < 0 || diem3 > 10){
        // alert("Điểm môn 3 phải từ 0 đến 10")
        element.errorDiem3.innerText = "Điểm chuẩn phải từ 0 đến 10"
        element.errorDiem3.classList.remove("hidden")
        return
    }
}

//B2: Tạo hàm xử lí sự kiện click với button
element.form.addEventListener('submit', (event) => {
    // event này đc lấy khi user click vào nút button khi có type là submit
    //B3:: lấy dữ liệu người dùng nhập vào
    //Quan trọng: khi dùng với thẻ form
    //THì phải dùng even.preventDefault() để ngăn form submit đi đâu cả
    event.preventDefault()
    const diemChuan = Number(element.inputDiemChuan.value)
    const diem1 = Number(element.inputDiem1.value)
    const diem2 = Number(element.inputDiem2.value)
    const diem3 = Number(element.inputDiem3.value)

    const khuVuc = element.khuVuc.value
    const doiTuong = element.doiTuong.value

    //B4: Tính điểm ưu tiên
    const diemUuTienKhuVuc = DIEM_UU_TIEN_KHU_VUC[khuVuc]
    const diemUuTienDoiTuong = DIEM_UU_TIEN_DOI_TUONG[doiTuong]

    console.log(diemChuan)
    console.log(diem1, diem2, diem3)
    console.log(khuVuc, doiTuong)
    console.log(diemUuTienKhuVuc, diemUuTienDoiTuong)

    //B4.1: Validate dữ liệu người dùng nhập vào
    validationInput(diemChuan, diem1, diem2, diem3)
    //Lưu ý: code chạy đc trc => clean code sau
    // if(isNaN(diemChuan) || isNaN(diem1) || isNaN(diem2) || isNaN(diem3)){
    //     alert("Vui lòng nhập số vào tất cả các trường điểm")
    //     return
    // }
    // // range điểm chuẩn và điểm trung bình môn phải từ 0 đến 30
    // if (diemChuan < 0 || diemChuan > 30){
    //     alert("Điểm chuẩn phải từ 0 đến 30")
    //     return
    // }
    // if (diem1 < 0 || diem1 > 10){
    //     alert("Điểm môn 1 phải từ 0 đến 10")
    //     return
    // }
    // if (diem2 < 0 || diem2 > 10){
    //     alert("Điểm môn 2 phải từ 0 đến 10")
    //     return
    // }
    // if (diem3 < 0 || diem3 > 10){
    //     alert("Điểm môn 3 phải từ 0 đến 10")
    //     return
    // }

    //B5: Tính tổng tiền
    const tongDiem = diem1 + diem2 + diem3 + diemUuTienDoiTuong + diemUuTienKhuVuc

    //B6: So sánh tổng điểm với điểm chuẩn và hiển thị kết quả
    if (tongDiem >= diemChuan) {
        alert(` Bạn đã đậu! Tổng điểm của bạn là: ${tongDiem}`)
    } else{
        alert(` Bạn đã rớt! Tổng điểm của bạn là: ${tongDiem}`)
    }
})  
