     // JavaScript para el menú hamburguesa
        document.querySelector('.hamburger').addEventListener('click', function() {
            document.querySelector('nav').classList.toggle('active');
        });
        
        // JavaScript para el formulario de contacto
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            // Por ahora, solo mostraremos una alerta
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            this.reset();
        });
        
        // JavaScript para el acordeón de preguntas frecuentes
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                // Cerrar otros items abiertos
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Alternar el item actual
                item.classList.toggle('active');
            });
        });