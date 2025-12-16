function validateBarcode() {
  const input = document.getElementById("barcodeInput").value;
  const resultArea = document.getElementById("result-area");

  resultArea.style.display = "block";

  // --- CORE LOGIC (UNIVERSAL) ---
  let p = false,
    q = false,
    r = false;
  let barcodeType = "Unknown";
  let calculationString = input;

  // 1. Evaluasi p (Length & Type)
  if (input.length === 13) {
    p = true;
    barcodeType = "EAN-13";
    calculationString = input;
  } else if (input.length === 12) {
    p = true;
    barcodeType = "UPC-A";
    calculationString = "0" + input;
  }

  // 2. Evaluasi q (Numeric)
  if (/^\d+$/.test(input)) {
    q = true;
  }

  // 3. Evaluasi r (Check Digit Math)
  let calcMsg = "Menunggu syarat p ^ q";
  if (p && q) {
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      let digit = parseInt(calculationString[i]);
      if (i % 2 === 0) sum += digit * 1;
      else sum += digit * 3;
    }

    let remainder = sum % 10;
    let checkDigitCalc = remainder === 0 ? 0 : 10 - remainder;
    let checkDigitInput = parseInt(input[input.length - 1]);

    calcMsg = `Σ:${sum} | Mod:${remainder} | Exp:${checkDigitCalc}`;

    if (checkDigitCalc === checkDigitInput) {
      r = true;
    }
  }

  // --- UPDATE UI ---
  document.getElementById("type-info").innerText = p
    ? `Terdeteksi: ${barcodeType}`
    : "Error: 12/13 digit";
  document.getElementById("calc-detail").innerText = calcMsg;

  updateBadge("badge-p", p);
  updateBadge("badge-q", q);
  updateBadge("badge-r", r);

  const finalDiv = document.getElementById("final-output");
  if (p && q && r) {
    finalDiv.className = "final-result valid";
    finalDiv.innerHTML = `VALID (${barcodeType})<br><span style='font-size:0.8em; opacity:0.9'>(p ∧ q ∧ r) ≡ T</span>`;
  } else {
    finalDiv.className = "final-result invalid";
    finalDiv.innerHTML = `INVALID<br><span style='font-size:0.8em; opacity:0.9'>(p ∧ q ∧ r) ≡ F</span>`;
  }
}

function updateBadge(id, value) {
  const el = document.getElementById(id);
  el.innerText = value ? "TRUE" : "FALSE";
  el.className = value ? "status-pill true" : "status-pill false";
}
