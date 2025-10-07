function tinhGiaiThua() {
  let n = parseInt(document.getElementById("n").value);
  const ketQua = document.getElementById("ketQua");

  if (isNaN(n) || n < 0) {
    ketQua.textContent = "Vui lòng nhập số nguyên không âm.";
    return;
  }

  let kq = 1;
  for (let i = 1; i <= n; i++) {
    kq *= i;
  }

  ketQua.textContent = `${n}! = ${kq}`;
}
