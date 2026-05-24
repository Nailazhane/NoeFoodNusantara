
function cekLayar() {
    if (window.innerWidth < 768) {
        document.body.classList.add("mobile");
    } else {
        document.body.classList.remove("mobile");
    }
}

window.addEventListener("load", cekLayar);
window.addEventListener("resize", cekLayar);


/* fitur slide */
let scrollAmount = 0; 

function slideRight() {
    const container = document.getElementById("testi");
    scrollAmount -= 250; 
    container.style.transform = "translateX(" + scrollAmount + "px)";
}

function slideLeft() {
    const container = document.getElementById("testi");
    scrollAmount += 250; 

    if (scrollAmount > 0) {
        scrollAmount = 0; 
    }
    container.style.transform = "translateX(" + scrollAmount + "px)";
}

// fitur modal resep untuk menampilkan pop up resep
function bukaResep(provinsi) {
    const modal = document.getElementById("modalResep");
    const judul = document.getElementById("judulResep");
    const isi = document.getElementById("isiResep");

    judul.innerText = "Daftar Resep " + provinsi;
    isi.innerHTML = daftarResep[provinsi] || "<p>Resep belum tersedia.</p>"; 
    modal.style.display = "block"; 
}

function tutupResep() {
    document.getElementById("modalResep").style.display = "none"; 
}


window.onclick = function(event) {
    const modal = document.getElementById("modalResep");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


/* animasi angka berganti */
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');

    const mulaiAnimasi = (counter) => {
        let target = parseInt(counter.getAttribute('data-target'), 10);
        
        if (isNaN(target)) {
            const textHTML = counter.nextElementSibling?.innerText || '';
            if (textHTML.includes('RESEP')) target = 32;
            else if (textHTML.includes('PULAU')) target = 4;
            else if (textHTML.includes('BAHAN')) target = 100;
            else target = 10; 
        }

        let count = 0;
        const duration = 1500;
        const stepTime = Math.max(Math.floor(duration / target), 20); 

        counter.timerId = setInterval(() => {
            count++;

            counter.innerText = (target === 100) ? count + '%' : count;

            if (count >= target) {
                clearInterval(counter.timerId);
            }
        }, stepTime);
    };

    const hentikanDanReset = (counter) => {
        if (counter.timerId) clearInterval(counter.timerId);
        counter.innerText = '0'; 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                mulaiAnimasi(entry.target); 
            } else {
                hentikanDanReset(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    
    counters.forEach(counter => observer.observe(counter));
});

