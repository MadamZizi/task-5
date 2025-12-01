
    // for простой цикл со счетчиком
    // while выполняется действие пока условие истинно
    // do... while  выполняет действие минимум 1 раз,даже если условие изначально false
    // for of работает с массивами и строками
    // for.... in  работает с объектами

//вывести таблицу умножения


        document.addEventListener('DOMContentLoaded', function() {
           
            const burgerMenu = document.getElementById('burgerMenu');
            const navMenu = document.getElementById('navMenu');
            
        
            function toggleMenu() {
                burgerMenu.classList.toggle('active');
                navMenu.classList.toggle('active');
                
           
                if (navMenu.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = 'auto';
                }
            }
            
           
            burgerMenu.addEventListener('click', toggleMenu);
            
            
            const navLinks = document.querySelectorAll('.nav-menu a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    burgerMenu.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
            });
            

            
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId.startsWith('#')) {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            window.scrollTo({
                                top: targetElement.offsetTop - 70,
                                behavior: 'smooth'
                            });
                        }
                    }
                });
            });
            
           
            function highlightCurrentSection() {
                const sections = document.querySelectorAll('section');
                const navLinks = document.querySelectorAll('.nav-menu a');
                
                let currentSectionId = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (window.scrollY >= (sectionTop - 100) && 
                        window.scrollY < (sectionTop + sectionHeight - 100)) {
                        currentSectionId = '#' + section.id;
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === currentSectionId) {
                        link.classList.add('active');
                    }
                });
            }
            
           
            window.addEventListener('scroll', highlightCurrentSection);
            
            
            highlightCurrentSection();
        });