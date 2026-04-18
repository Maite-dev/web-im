document.addEventListener('DOMContentLoaded', () => {
    
    // Inicializar EmailJS con tu Public Key (obténlo de https://www.emailjs.com/)
    emailjs.init("YOUR_PUBLIC_KEY"); // Reemplaza con tu clave pública
    
    // 1. Menú Móvil
    const btnMenu = document.getElementById('btn-menu');
    const menuMobile = document.getElementById('menu-mobile');

    btnMenu.addEventListener('click', () => {
        // Intercambia la clase 'hidden' para mostrar u ocultar el menú
        menuMobile.classList.toggle('hidden');
    });

    // 2. Cerrar menú al hacer click en un enlace (para móviles)
    const mobileLinks = menuMobile.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuMobile.classList.add('hidden');
        });
    });

    // 3. Manejo del Formulario de Contacto
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button');
        submitBtn.innerText = 'Enviando...';
        submitBtn.disabled = true;

        // Obtener los valores del formulario
        const formData = new FormData(contactForm);
        const data = {
            from_name: formData.get('name'), // Asegúrate de que los inputs tengan name="name", etc.
            from_email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };

        // Enviar email usando EmailJS
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", data) // Reemplaza con tus IDs de EmailJS
            .then(function(response) {
                alert('¡Mensaje enviado exitosamente! Nos comunicaremos con usted pronto.');
                contactForm.reset();
                submitBtn.innerText = 'Enviar Solicitud';
                submitBtn.disabled = false;
            }, function(error) {
                alert('Error al enviar el mensaje: ' + JSON.stringify(error));
                submitBtn.innerText = 'Enviar Solicitud';
                submitBtn.disabled = false;
            });
    });

    // 4. Efecto de aparición al hacer scroll (opcional)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    // Aplicar a las tarjetas de servicio
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        observer.observe(card);
    });
});