function showCategory(categoryId) {
  const sections = document.querySelectorAll(".menu-section");
  sections.forEach(section => section.classList.add("hidden"));
  document.getElementById(categoryId).classList.remove("hidden");
}

/* LANGUAGE SUPPORT */
function setLanguage(lang) {
  if (lang === "ml") {
    document.getElementById("subtitle").innerText = "രുചികരമായ ഭക്ഷണം • മികച്ച ഗുണമേന്മ";
    document.getElementById("startersTitle").innerText = "സ്റ്റാർട്ടേഴ്സ്";
    document.getElementById("mainTitle").innerText = "പ്രധാന ഭക്ഷണം";
    document.getElementById("drinksTitle").innerText = "പാനീയങ്ങൾ";
    document.getElementById("dessertTitle").innerText = "ഡെസേർട്ട്";

    document.getElementById("s1").innerText = "ചിക്കൻ 65";
    document.getElementById("s2").innerText = "ഗോബി മഞ്ചൂരിയൻ";
    document.getElementById("s3").innerText = "പനീർ ടിക്ക";

    document.getElementById("m1").innerText = "ചിക്കൻ ബിരിയാണി";
    document.getElementById("m2").innerText = "വെജ് ഫ്രൈഡ് റൈസ്";
    document.getElementById("m3").innerText = "ബട്ടർ ചിക്കൻ";
  } else {
    location.reload(); // reset to English
  }
}
