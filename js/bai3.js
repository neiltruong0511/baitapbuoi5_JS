const element3 = {
    form: document.getElementById('formTienThue'),
    inputHoTen: document.getElementById('hoTen'),
    inputthuNhap: document.getElementById('thuNhap'),
    inputnguoiPhuThuoc: document.getElementById('nguoiPhuThuoc'),
    errorhoTen: document.getElementById('errorhoTen'),
    errorthuNhap: document.getElementById('errorthuNhap'),
    errornguoiPhuThuoc: document.getElementById('errornguoiPhuThuoc')
}

const validationInput3 = (hoTen, thuNhap, nguoiPhuThuoc) => {
    let isValid = true

    element3.errorhoTen.classList.add("hidden")
    element3.errorthuNhap.classList.add("hidden")
    element3.errornguoiPhuThuoc.classList.add("hidden")

    if (isNaN(thuNhap) || isNaN(nguoiPhuThuoc)) {
        alert("Vui lòng nhập số vào tất cả các trường thu nhập và số người phụ thuộc")
        isValid = false
    }
    if (!hoTen.trim()){
        element3.errorhoTen.innerText ="Vui lòng nhập họ và tên"
        element3.errorhoTen.classList.remove("hidden")
        isValid = false
    }
    if (thuNhap <= 0){
        element3.errorthuNhap.innerText = "Nhập thu nhập năm không hợp lệ"
        element3.errorthuNhap.classList.remove("hidden")
        isValid = false
    }
    if (nguoiPhuThuoc < 0 || !Number.isInteger(nguoiPhuThuoc)){
        element3.errornguoiPhuThuoc.innerText = "Nhập số người phụ thuộc không hợp lệ"
        element3.errornguoiPhuThuoc.classList.remove("hidden")
        isValid = false
    }
    return isValid
}
const tinhThuNhapChiuThue = (thuNhap, nguoiPhuThuoc) => {
  return thuNhap - 4 - nguoiPhuThuoc * 1.6
}
const tinhThue = (tntt) => {
  if (tntt <= 60) return tntt * 0.05
  if (tntt <= 120) return tntt * 0.1
  if (tntt <= 210) return tntt * 0.15
  if (tntt <= 384) return tntt * 0.2
  if (tntt <= 624) return tntt * 0.25
  if (tntt <= 960) return tntt * 0.3
  return tntt * 0.35
}
element3.form.addEventListener("submit", (e) => {
  e.preventDefault();

  const hoTen = element3.inputHoTen.value.trim()
  const thuNhap = Number(element3.inputthuNhap.value) / 1000000;
  const nguoiPhuThuoc = Number(
    element3.inputnguoiPhuThuoc.value
  )

  const isValid = validationInput3(hoTen, thuNhap, nguoiPhuThuoc);
  if (!isValid) return;

  const tntt = tinhThuNhapChiuThue(
    thuNhap,
    nguoiPhuThuoc
  );

  if (tntt <= 0) {
    alert("Không cần đóng thuế");
    return;
  }

  const thue = tinhThue(tntt);

  alert(
    `${hoTen} phải trả thuế: ${thue.toFixed(2)} triệu VND`
  );
});