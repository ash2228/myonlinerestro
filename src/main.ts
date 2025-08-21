document.addEventListener('DOMContentLoaded', function () {
    (document.querySelector("html") as HTMLElement).setAttribute("data-theme", "dark");
    // Form submission handler
    const contactForm = document.getElementById('contactForm') as HTMLFormElement;
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = (contactForm.querySelector('input[type="text"]') as HTMLInputElement).value;
            const city = (contactForm.querySelectorAll('input[type="text"]')[1] as HTMLInputElement).value;
            const restaurant = (contactForm.querySelectorAll('input[type="text"]')[2] as HTMLInputElement).value;

            // Get selected checkboxes
            const checkboxes = contactForm.querySelectorAll('input[type="checkbox"]:checked');
            const selectedOptions = Array.from(checkboxes).map(cb => ((cb.parentElement as HTMLInputElement).textContent as string).trim());

            // In a real app, you would send this data to your server
            console.log('Form submitted:', {
                name,
                city,
                restaurant,
                needs: selectedOptions
            });

            // Show success message
            const originalButtonText = (contactForm.querySelector('button[type="submit"]') as HTMLInputElement).textContent;
            const submitButton = contactForm.querySelector('button[type="submit"]') as HTMLButtonElement;
            submitButton.textContent = 'Thank You!';
            submitButton.classList.add('btn-success');
            submitButton.classList.remove('btn-primary');

            // Reset form after 2 seconds
            setTimeout(() => {
                contactForm.reset();
                submitButton.textContent = originalButtonText;
                submitButton.classList.remove('btn-success');
                submitButton.classList.add('btn-primary');
            }, 2000);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector<HTMLElement>(targetId);
            if (targetElement) {
                const y = targetElement.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({
                    top: y,
                    behavior: "smooth"
                });
            }
        });
    });


    // Theme switcher (optional)
    const themeSwitcher = document.createElement('div');
    themeSwitcher.className = 'fixed bottom-4 right-4 z-50';
    themeSwitcher.innerHTML = `
        <div class="dropdown dropdown-top dropdown-end">
            <label tabindex="0" class="btn btn-circle btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            </label>
            <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                <li><button data-set-theme="light">Light</button></li>
                <li><button data-set-theme="dark">Dark</button></li>
                <li><button data-set-theme="cupcake">Cupcake</button></li>
                <li><button data-set-theme="business">Business</button></li>
            </ul>
        </div>
    `;
    document.body.appendChild(themeSwitcher);

    // Handle theme switching
    document.querySelectorAll<HTMLElement>('[data-set-theme]').forEach(button => {
        button.addEventListener('click', (event) => {
            const target = event.currentTarget as HTMLElement;
            const theme = target.getAttribute('data-set-theme');
            if (theme) {
                document.documentElement.setAttribute('data-theme', theme);
                localStorage.setItem('theme', theme);
            }
        });
    });


    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
});