  // Görsel URL'leri
  const images = {
    image1: '../../images/alfabet.png',
    image2: '../../images/alfabet.png',
    image3: '../../images/alman-bayragi.png',
    image4: 'https://via.placeholder.com/600x400?text=Görsel+4', // Yeni görsel
    image5: 'https://via.placeholder.com/600x400?text=Görsel+5', // Yeni görsel
};

// Modal açma fonksiyonu
function showImage(imageId) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');

    // Görsel var mı kontrol et
    if (images[imageId]) {
        modalImage.src = images[imageId];
        modal.style.display = 'block';
    } else {
        console.error('Görsel bulunamadı:', imageId);
    }
}

// Modal'ı kapatma fonksiyonu
const closeBtn = document.getElementsByClassName('close')[0];
closeBtn.onclick = function() {
    document.getElementById('modal').style.display = 'none';
}

// Modal'ı tıklama ile kapatma
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Tüm görsel div'lerine tıklama olayları ekleme
document.querySelectorAll('.image-div').forEach(div => {
    div.addEventListener('click', function() {
        const imageId = this.getAttribute('data-image-id');
        showImage(imageId);
    });
});


