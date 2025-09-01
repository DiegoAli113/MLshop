        // JavaScript para el menú hamburguesa
        document.querySelector('.hamburger').addEventListener('click', function() {
            document.querySelector('nav').classList.toggle('active');
        });
        
        // JavaScript para las miniaturas de imágenes
        const thumbnails = document.querySelectorAll('.thumbnail');
        const mainImage = document.getElementById('main-image');
        
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Remover clase active de todas las miniaturas
                thumbnails.forEach(t => t.classList.remove('active'));
                
                // Añadir clase active a la miniatura clickeada
                this.classList.add('active');
                
                // Cambiar la imagen principal
                const newImageSrc = this.getAttribute('data-image');
                mainImage.src = newImageSrc;
            });
        });
        
        // JavaScript para los selectores de color
        const colorOptions = document.querySelectorAll('.color-option');
        
        colorOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remover clase active de todas las opciones de color
                colorOptions.forEach(o => o.classList.remove('active'));
                
                // Añadir clase active a la opción clickeada
                this.classList.add('active');
            });
        });
        
        // JavaScript para los selectores de talla
        const sizeOptions = document.querySelectorAll('.size-option');
        
        sizeOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remover clase active de todas las opciones de talla
                sizeOptions.forEach(o => o.classList.remove('active'));
                
                // Añadir clase active a la opción clickeada
                this.classList.add('active');
            });
        });
        
        // JavaScript para el selector de cantidad
        const decreaseBtn = document.getElementById('decrease');
        const increaseBtn = document.getElementById('increase');
        const quantityInput = document.querySelector('.quantity-input');
        
        decreaseBtn.addEventListener('click', function() {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue < 10) {
                quantityInput.value = currentValue + 1;
            }
        });
        
        // Añadir productos al carrito
        const addToCartButtons = document.querySelectorAll('.add-to-cart-sm, .btn-primary');
        const cartCount = document.querySelector('.cart-count');
        let count = 3;
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                count++;
                cartCount.textContent = count;
                
                // Animación de feedback
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Añadido';
                this.style.backgroundColor = '#4CAF50';
                
                setTimeout(function() {
                    button.innerHTML = originalText;
                    button.style.backgroundColor = '';
                }, 1500);
            });
        });