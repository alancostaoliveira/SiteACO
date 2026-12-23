window.tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                brand: {
                    cyan: '#06b6d4',
                    emerald: '#10b981',
                    slate: '#0f172a',
                    card: '#1e293b',
                }
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark / Light Mode Toggle
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');
    const themeIcon = document.getElementById('themeIcon');
    const themeIconMobile = document.getElementById('themeIconMobile');

    function updateThemeIcons(isDark) {
        const cls = isDark ? 'fa-solid fa-sun text-base' : 'fa-solid fa-moon text-base';
        themeIcon.className = cls;
        themeIconMobile.className = cls;
    }

    function toggleTheme() {
        const isDark = htmlEl.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcons(isDark);
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        htmlEl.classList.remove('dark');
        updateThemeIcons(false);
    } else {
        htmlEl.classList.add('dark');
        updateThemeIcons(true);
    }

    themeToggle.addEventListener('click', toggleTheme);
    themeToggleMobile.addEventListener('click', toggleTheme);

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    // 3. Interactive Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const emptyMsg = document.getElementById('emptyProjectsMsg');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(button => {
                button.classList.remove('bg-cyan-500', 'text-white');
                button.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
            });
            btn.classList.add('bg-cyan-500', 'text-white');
            btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');

            const filter = btn.dataset.filter;
            let visibleCount = 0;

            projectCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                if (match) {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else {
                    card.classList.add('hidden');
                }
            });

            emptyMsg.classList.toggle('hidden', visibleCount > 0);
        });
    });

    // 4. Subtle Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.12 });
    reveals.forEach(element => observer.observe(element));

    // 5. Contact Form Handling (Client-side validation + friendly message)
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        if (!name) return;

        formFeedback.textContent = `Obrigado, ${name}! Sua mensagem foi recebida com sucesso. Retornarei em breve!`;
        formFeedback.classList.remove('hidden');
        contactForm.reset();

        setTimeout(() => {
            formFeedback.classList.add('hidden');
        }, 6000);
    });
});
