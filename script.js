// 1. زر رسالة الترحيب 
alert("اهلا بالعيون الحلوه🙈")
document.getElementById("welcomeBtn").addEventListener("click", function() {
    document.getElementById("welcomeMsg").textContent = "أهلاً بيك نورت صفحتي! ❤️";
    alert("أهلاً بيك في صفحتي البحثية!");
});

// 2. زر تغيير لون الخلفية
document.getElementById("colorBtn").addEventListener("click", function() {
    document.body.style.backgroundColor = "#ffe0ec";
});

// 3. زر إظهار / إخفاء القسم
document.getElementById("hideBtn").addEventListener("click", function() {
    let section = document.getElementById("mySection");
    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
});
