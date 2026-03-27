const element2 = {
    form: document.getElementById('formTienDien'),
    inputTen: document.getElementById('tenNguoiDung'),
    inputKw: document.getElementById('kwDien'),
    btntinhTienDien: document.getElementById('btntinhTienDien'),
    errorTen: document.getElementById('errorTen'),
    errorKw: document.getElementById('errorKw')
}

const validationInput2 = (tenNguoiDung, kwDien) => {
    let isValid = true

    // reset lỗi
    element2.errorTen.classList.add("hidden")
    element2.errorKw.classList.add("hidden")

    if (isNaN(kwDien)) {
        alert("Vui lòng nhập số vào trường Kw điện tiêu thụ")
        isValid = false
    }

    if (!tenNguoiDung.trim()) {
        element2.errorTen.innerText = "Vui lòng nhập tên"
        element2.errorTen.classList.remove("hidden")
        isValid = false
    }

    if (kwDien <= 0) {
        element2.errorKw.innerText = "Số Kw không hợp lệ"
        element2.errorKw.classList.remove("hidden")
        isValid = false
    }

    return isValid
}
const tinhTienDien = (kw) => {
  let tien = 0;

  if (kw <= 50) {
    tien = kw * 500
  } else if (kw <= 100) {
    tien = 50 * 500 + (kw - 50) * 650
  } else if (kw <= 200) {
    tien = 50 * 500 + 50 * 650 + (kw - 100) * 850
  } else if (kw <= 350) {
    tien = 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100
  } else {
    tien =
      50 * 500 +
      50 * 650 +
      100 * 850 +
      150 * 1100 +
      (kw - 350) * 1300
  }

  return tien
}
element2.form.addEventListener("submit", (event) => {
  event.preventDefault()

  
  const ten = element2.inputTen.value.trim()
  const kw = Number(element2.inputKw.value)

  console.log(ten, kw)

  
  const isValid = validationInput2(ten, kw)
  if (!isValid) return

  
  const tien = tinhTienDien(kw)

  
  alert(` Với ${kw} (Kw) điện ${ten} phải trả là: ${tien.toLocaleString()} VND`)
})