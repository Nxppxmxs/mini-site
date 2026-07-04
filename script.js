document.getElementById('scrollBtn').addEventListener('click', function() {
    document.getElementById('about-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const aboutSection = document.getElementById('about-section');
    const eduSection = document.getElementById('education-section');
    const worksSection = document.getElementById('works-section'); // เพิ่มหน้า Works
    const skillsSection = document.getElementById('skills-section');
    
    const scrollPos = window.scrollY + 100;
    
    // เช็กเงื่อนไข: ถ้าเลื่อนอยู่หน้า About (หน้า 2) หรือ หน้า Works และ Skills เป็นต้นไป ให้ Navbar เป็นสีดำ
    if ((scrollPos >= aboutSection.offsetTop && scrollPos < eduSection.offsetTop) ||
        (scrollPos >= worksSection.offsetTop)) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled'); // หน้า 1 และ 3 (Education) ใช้ตัวหนังสือสีขาว
    }
});

const backToTopBtn = document.querySelector('.back-to-top');

// โชว์/ซ่อน ปุ่มเมื่อเลื่อนลงมาเกิน 200px
window.addEventListener('scroll', function() {
    if (window.scrollY > 200) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

// กดแล้วเลื่อนขึ้นบนสุดแบบนุ่มนวล
backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});