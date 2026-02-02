const scriptURL = "https://script.google.com/macros/s/AKfycbxSdtX0rPV0tqhQrV2fBBB-nCsHWAFLXfBRhW8FFsWvgs8967wzT1aKgd_pCShMK5Qp/exec";
let form = document.getElementById("form_contact");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
  })
  .then(response => response.json()) 
  .then(data => {
    if (data.result === "success") {
      alert("Order placed successfully! ✅"); 
      form.reset(); 
    } else {
      alert("Something went wrong: " + (data.error || "Unknown error"));
    }
  })
  .catch(error => {
    alert("Error sending form: " + error.message);
  });
});
let index = document.getElementById("index");
index.addEventListener("click",()=>{
window.location.href="index.html";
}

);