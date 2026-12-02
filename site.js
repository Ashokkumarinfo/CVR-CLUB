// Enter the business number with its country code to enable calling.
const businessPhone = "";
if (/^\+[1-9]\d{7,14}$/.test(businessPhone)) {
  const call = document.getElementById("call");
  call.href = `tel:${businessPhone}`;
  call.removeAttribute("aria-disabled");
  document.getElementById("call-note").textContent = businessPhone;
}
