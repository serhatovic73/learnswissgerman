const commentForm = document.getElementById("commentForm");
const commentsList = document.getElementById("commentsList");
const submitNameButton = document.getElementById("submitName");
const nameModal = document.getElementById("nameModal");
const userNameInput = document.getElementById("userName");
let userName = ""; // Kullanıcı adı değişkeni

// Sayfa yüklendiğinde modal'ı göster
window.onload = function() {
    // localStorage'dan kullanıcı adını al
    const storedName = localStorage.getItem("userName");
    if (storedName) {
        userName = storedName;
        nameModal.style.display = "none";
        commentForm.style.display = "block"; // Yorum formunu göster
    } else {
        nameModal.style.display = "block"; // Ad girme modal'ını göster
    }

    // Yorumları localStorage'dan al ve 30 gün geçerli olanları listele
    const comments = getValidComments();
    comments.forEach(comment => {
        displayComment(comment);
    });
}

// Kullanıcı adını gönderme işlemi
submitNameButton.addEventListener("click", function () {
    userName = userNameInput.value.trim();

    if (userName) {
        // Kullanıcı adını kaydet ve modal'ı kapat
        localStorage.setItem("userName", userName);
        nameModal.style.display = "none";
        commentForm.style.display = "block"; // Yorum formunu göster
    } else {
        alert("Lütfen geçerli bir isim girin!");
    }
});

// Yorum gönderme işlemi
commentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const commentText = document.getElementById("comment").value;

    if (commentText) {
        const comment = {
            text: commentText,
            name: userName,
            timestamp: new Date().getTime() // Zaman damgası ekle
        };

        // Yeni yorumu localStorage'a ekle
        addCommentToLocalStorage(comment);

        // Yeni yorumu sayfada göster
        displayComment(comment);

        // Formu sıfırla
        document.getElementById("comment").value = "";

        // Sayfanın altına kaydır
        commentsList.scrollTop = commentsList.scrollHeight;
    }
});

// Yeni yorumu localStorage'a ekle
function addCommentToLocalStorage(comment) {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.push(comment);
    localStorage.setItem("comments", JSON.stringify(comments));
}

// Yorumları localStorage'dan al ve 30 gün geçerli olanları filtrele
function getValidComments() {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    const currentTime = new Date().getTime();
    const thirtyDaysInMilliseconds = 30 * 24 * 60 * 60 * 1000; // 30 gün (milisaniye cinsinden)

    // 30 günden daha eski olan yorumları çıkar
    comments = comments.filter(comment => {
        return (currentTime - comment.timestamp) <= thirtyDaysInMilliseconds;
    });

    // Yorumları tekrar localStorage'a kaydet
    localStorage.setItem("comments", JSON.stringify(comments));
    return comments;
}

// Yeni yorumu sayfada göster
function displayComment(comment) {
    const commentDiv = document.createElement("div");
    commentDiv.classList.add("comment");
    commentDiv.innerHTML = `
        <div class="name">${comment.name}</div>
        <div class="text">${comment.text}</div>
    `;
    commentsList.appendChild(commentDiv);
}

// Scroll to top butonunu göster ve gizle
window.onscroll = function () {
    const topButton = document.getElementById("topButton");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
};

// Scroll to top fonksiyonu
function scrollToTop() {
    document.body.scrollTop = 0; // Safari
    document.documentElement.scrollTop = 0; // Diğer tarayıcılar
}
