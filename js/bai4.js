const element4 = {
  form: document.getElementById("formTienCap"),
  maKH: document.getElementById("maKH"),
  loaiKH: document.getElementById("loaiKH"),
  soKetNoi: document.getElementById("soKetNoi"),
  soKenh: document.getElementById("soKenh"),

  groupSoKetNoi: document.getElementById("groupSoKetNoi"),

  errormaKH: document.getElementById("errormaKH"),
  errorloaiKH: document.getElementById("errorloaiKH"),
  errorsoKetNoi: document.getElementById("errorsoKetNoi"),
  errorsoKenh: document.getElementById("errorsoKenh"),

  ketQua: document.getElementById("ketQuaTienCap"),
}


element4.loaiKH.addEventListener("change", () => {
  if (element4.loaiKH.value === "doanhNghiep") {
    element4.groupSoKetNoi.classList.remove("hidden")
    element4.soKetNoi.disabled = false;
  } else {
    element4.groupSoKetNoi.classList.add("hidden")
    element4.soKetNoi.disabled = true;
    element4.soKetNoi.value = ""
  }
})


const validateCap = (maKH, loaiKH, soKenh, soKetNoi) => {
  let isValid = true


  element4.errormaKH.classList.add("hidden")
  element4.errorloaiKH.classList.add("hidden")
  element4.errorsoKenh.classList.add("hidden")
  element4.errorsoKetNoi.classList.add("hidden")


  if (!maKH.trim()) {
    element4.errormaKH.innerText = "Vui lòng nhập mã khách hàng"
    element4.errormaKH.classList.remove("hidden");
    isValid = false
  }


  if (!loaiKH) {
    element4.errorloaiKH.innerText = "Vui lòng chọn loại khách hàng";
    element4.errorloaiKH.classList.remove("hidden");
    isValid = false
  }


  if (isNaN(soKenh)) {
    element4.errorsoKenh.innerText = "Vui lòng nhập số kênh";
    element4.errorsoKenh.classList.remove("hidden");
    isValid = false
  } else if (soKenh < 0) {
    element4.errorsoKenh.innerText = "Số kênh không hợp lệ";
    element4.errorsoKenh.classList.remove("hidden");
    isValid = false
  }


  if (loaiKH === "doanhNghiep") {
    if (
      isNaN(soKetNoi) ||
      soKetNoi <= 0 ||
      !Number.isInteger(soKetNoi)
    ) {
      element4.errorsoKetNoi.innerText =
        "Số kết nối không hợp lệ";
      element4.errorsoKetNoi.classList.remove("hidden");
      isValid = false;
    }
  }

  return isValid
}


const tinhTienNhaDan = (soKenh) => {
  return 4.5 + 20.5 + soKenh * 7.5
}

const tinhTienDoanhNghiep = (soKetNoi, soKenh) => {
  let phiCoBan = 75

  if (soKetNoi > 10) {
    phiCoBan += (soKetNoi - 10) * 5
  }

  return 15 + phiCoBan + soKenh * 50
}


element4.form.addEventListener("submit", (e) => {
  e.preventDefault()


  element4.ketQua.classList.add("hidden")
  const maKH = element4.maKH.value.trim()
  const loaiKH = element4.loaiKH.value;
  const soKenh = Number(element4.soKenh.value)
  const soKetNoi = Number(element4.soKetNoi.value)

  const isValid = validateCap(maKH, loaiKH, soKenh, soKetNoi)
  if (!isValid) return

  let tongTien = 0

  if (loaiKH === "nhaDan") {
    tongTien = tinhTienNhaDan(soKenh)
  } else {
    tongTien = tinhTienDoanhNghiep(soKetNoi, soKenh)
  }


  element4.ketQua.innerText =
    `Mã KH: ${maKH} - Tiền cáp: ${tongTien.toLocaleString()} $`

  element4.ketQua.classList.remove("hidden")
})