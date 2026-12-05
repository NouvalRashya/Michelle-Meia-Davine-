function showPage(pageId) {
    const sections = document.querySelectorAll('section');
    sections.forEach(s => s.classList.remove('active'));
    
    const target = document.getElementById(pageId);
    if(target) target.classList.add('active');
}

function zoomAndGo(element, pageId) {
    element.classList.add('zoom-effect');
    setTimeout(() => {
        showPage(pageId);
        element.classList.remove('zoom-effect');
    }, 350); 
}

// FUNGSI PROPOSAL (Ubah teks & Besarkan tombol Yes)
let yesScale = 1;
function growYes() {
    const btnYes = document.getElementById('btn-yes');
    const question = document.getElementById('question-text');
    
    // Ubah teks pertanyaan
    question.innerText = "PLEASE? 🥺";
    question.style.color = "#e4002b";

    // Perbesar tombol Yes
    yesScale += 0.8; 
    btnYes.style.transform = `scale(${yesScale})`;
}

// FUNGSI IGNORE PINDAH-PINDAH (Page 1)
const btnIgnore = document.getElementById('btn-ignore');
if(btnIgnore) {
    btnIgnore.addEventListener('mouseover', () => {
        const maxX = window.innerWidth - btnIgnore.offsetWidth - 20;
        const maxY = window.innerHeight - btnIgnore.offsetHeight - 20;
        
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        btnIgnore.style.position = 'fixed';
        btnIgnore.style.left = randomX + 'px';
        btnIgnore.style.top = randomY + 'px';
        btnIgnore.style.zIndex = '999';
    });
}