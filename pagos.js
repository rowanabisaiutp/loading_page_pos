// Funcionalidades específicas para la página de pagos

document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos del plan desde la URL
    loadPlanData();
    
    // Configurar formulario de pago
    setupPaymentForm();
    
    // Configurar validaciones de tarjeta
    setupCardValidation();
});

// Cargar datos del plan seleccionado
function loadPlanData() {
    const urlParams = new URLSearchParams(window.location.search);
    const planData = urlParams.get('plan');
    
    if (planData) {
        try {
            const plan = JSON.parse(decodeURIComponent(planData));
            updatePaymentSummary(plan);
            
            // Verificar si es el plan básico para mostrar descarga directa
            if (plan.plan === 'Básico') {
                showDirectDownload();
            } else {
                showPaymentMethods();
            }
        } catch (error) {
            console.error('Error al cargar datos del plan:', error);
            // Usar datos por defecto
            updatePaymentSummary({
                plan: 'Plan Profesional',
                price: 59,
                features: ['Productos ilimitados', 'Hasta 5 usuarios', 'Reportes avanzados', 'Integración con e-commerce', 'Soporte prioritario']
            });
            showPaymentMethods();
        }
    } else {
        // Datos por defecto si no hay parámetros
        updatePaymentSummary({
            plan: 'Plan Básico',
            price: 29,
            features: ['Hasta 100 productos', '1 usuario', 'Reportes básicos', 'Soporte por email']
        });
        showDirectDownload();
    }
}

// Actualizar resumen de pago
function updatePaymentSummary(plan) {
    const planNameElement = document.querySelector('.plan-name span');
    const planPriceElement = document.querySelector('.plan-price .amount');
    const planFeaturesList = document.querySelector('.plan-features ul');
    
    if (planNameElement) {
        planNameElement.textContent = plan.plan;
    }
    
    if (planPriceElement) {
        planPriceElement.textContent = plan.price;
    }
    
    if (planFeaturesList && plan.features) {
        planFeaturesList.innerHTML = '';
        plan.features.forEach(feature => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
            planFeaturesList.appendChild(li);
        });
    }
    
    // Actualizar totales
    updateTotals(plan.price);
}

// Actualizar totales
function updateTotals(subtotal) {
    const iva = subtotal * 0.16; // 16% IVA
    const total = subtotal + iva;
    
    const subtotalElement = document.querySelector('.total-row:nth-child(1) span:last-child');
    const ivaElement = document.querySelector('.total-row:nth-child(2) span:last-child');
    const totalElement = document.querySelector('.total-row.total-final span:last-child');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (ivaElement) ivaElement.textContent = `$${iva.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

// Mostrar sección de descarga directa
function showDirectDownload() {
    const paymentSection = document.getElementById('paymentSection');
    const directDownloadSection = document.getElementById('directDownloadSection');
    const paymentFormSection = document.querySelector('.payment-form-section');
    
    if (paymentSection) paymentSection.style.display = 'none';
    if (directDownloadSection) directDownloadSection.style.display = 'block';
    if (paymentFormSection) paymentFormSection.style.display = 'none';
}

// Mostrar sección de métodos de pago
function showPaymentMethods() {
    const paymentSection = document.getElementById('paymentSection');
    const directDownloadSection = document.getElementById('directDownloadSection');
    const paymentFormSection = document.querySelector('.payment-form-section');
    
    if (paymentSection) paymentSection.style.display = 'block';
    if (directDownloadSection) directDownloadSection.style.display = 'none';
    if (paymentFormSection) paymentFormSection.style.display = 'block';
}

// Descargar plan básico
function downloadBasicPlan() {
    // Mostrar notificación de descarga iniciada
    showNotification('Iniciando descarga del Plan Básico...', 'info');
    
    // Simular descarga
    setTimeout(() => {
        // Crear un enlace temporal para la descarga
        const downloadLink = document.createElement('a');
        downloadLink.href = '#'; // Cambia esto por la URL real del archivo
        downloadLink.download = 'POS_Pro_Basico_Setup.exe'; // Nombre del archivo a descargar
        downloadLink.style.display = 'none';
        
        // Agregar al DOM y hacer clic
        document.body.appendChild(downloadLink);
        downloadLink.click();
        
        // Remover el enlace temporal
        document.body.removeChild(downloadLink);
        
        // Mostrar notificación de éxito
        showNotification('¡Descarga completada! Revisa tu carpeta de descargas.', 'success');
        
        // Mostrar modal de éxito
        showDownloadSuccessModal();
    }, 1500);
}

// Mostrar modal de éxito de descarga
function showDownloadSuccessModal() {
    const successModal = document.createElement('div');
    successModal.className = 'modal';
    successModal.style.display = 'block';
    successModal.innerHTML = `
        <div class="modal-content">
            <div class="success-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>¡Plan Básico Descargado!</h3>
                <p>Tu software POS Pro Plan Básico se ha descargado exitosamente.</p>
                
                <div class="download-instructions">
                    <h4>Próximos pasos:</h4>
                    <ol>
                        <li>Busca el archivo "POS_Pro_Basico_Setup.exe" en tu carpeta de descargas</li>
                        <li>Ejecuta el instalador como administrador</li>
                        <li>Sigue el asistente de instalación</li>
                        <li>¡Comienza a usar POS Pro!</li>
                    </ol>
                </div>
                
                <div class="download-actions">
                    <button class="btn btn-primary" onclick="closeDownloadSuccessModal()">
                        <i class="fas fa-check"></i>
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
}

// Cerrar modal de éxito de descarga
function closeDownloadSuccessModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Configurar formulario de pago
function setupPaymentForm() {
    const paymentForm = document.getElementById('paymentForm');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processPayment();
        });
    }
}

// Configurar validaciones de tarjeta
function setupCardValidation() {
    const cardNumber = document.getElementById('cardNumber');
    const expiry = document.getElementById('expiry');
    const cvv = document.getElementById('cvv');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            formatCardNumber(e.target);
        });
    }
    
    if (expiry) {
        expiry.addEventListener('input', function(e) {
            formatExpiry(e.target);
        });
    }
    
    if (cvv) {
        cvv.addEventListener('input', function(e) {
            formatCVV(e.target);
        });
    }
}

// Formatear número de tarjeta
function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})/g, '$1 ').trim();
    input.value = value.substring(0, 19);
}

// Formatear fecha de expiración
function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value.substring(0, 5);
}

// Formatear CVV
function formatCVV(input) {
    let value = input.value.replace(/\D/g, '');
    input.value = value.substring(0, 4);
}

// Procesar pago
function processPayment() {
    const form = document.getElementById('paymentForm');
    const formData = new FormData(form);
    
    // Validar formulario
    if (!validatePaymentForm(formData)) {
        return;
    }
    
    // Mostrar indicador de procesamiento
    showProcessingIndicator();
    
    // Simular procesamiento de pago
    setTimeout(() => {
        hideProcessingIndicator();
        showPaymentSuccess();
    }, 3000);
}

// Validar formulario de pago
function validatePaymentForm(formData) {
    const cardNumber = formData.get('cardNumber').replace(/\s/g, '');
    const cardName = formData.get('cardName');
    const expiry = formData.get('expiry');
    const cvv = formData.get('cvv');
    const email = formData.get('email');
    const terms = formData.get('terms');
    
    // Validar número de tarjeta (Luhn algorithm básico)
    if (!isValidCardNumber(cardNumber)) {
        showNotification('Número de tarjeta inválido', 'error');
        return false;
    }
    
    if (!cardName || cardName.trim().length < 3) {
        showNotification('Nombre en la tarjeta es requerido', 'error');
        return false;
    }
    
    if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
        showNotification('Fecha de expiración inválida (formato: MM/AA)', 'error');
        return false;
    }
    
    if (!cvv || cvv.length < 3) {
        showNotification('CVV inválido', 'error');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showNotification('Email inválido', 'error');
        return false;
    }
    
    if (!terms) {
        showNotification('Debes aceptar los términos y condiciones', 'error');
        return false;
    }
    
    return true;
}

// Validar número de tarjeta (algoritmo de Luhn)
function isValidCardNumber(cardNumber) {
    if (cardNumber.length < 13 || cardNumber.length > 19) {
        return false;
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Mostrar indicador de procesamiento
function showProcessingIndicator() {
    const submitButton = document.querySelector('#paymentForm button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando Pago...';
        submitButton.disabled = true;
    }
}

// Ocultar indicador de procesamiento
function hideProcessingIndicator() {
    const submitButton = document.querySelector('#paymentForm button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = '<i class="fas fa-lock"></i> Pagar de Forma Segura';
        submitButton.disabled = false;
    }
}

// Mostrar éxito del pago
function showPaymentSuccess() {
    // Crear modal de éxito
    const successModal = document.createElement('div');
    successModal.className = 'modal';
    successModal.style.display = 'block';
    successModal.innerHTML = `
        <div class="modal-content">
            <div class="success-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>¡Pago Exitoso!</h3>
                <p>Tu suscripción a POS Pro ha sido activada correctamente.</p>
                <div class="success-details">
                    <p><strong>Plan:</strong> <span id="successPlan"></span></p>
                    <p><strong>Email:</strong> <span id="successEmail"></span></p>
                    <p><strong>Fecha:</strong> <span id="successDate"></span></p>
                </div>
                <p>Recibirás un email de confirmación con los detalles de acceso.</p>
                <button class="btn btn-primary" onclick="closeSuccessModal()">
                    <i class="fas fa-home"></i>
                    Ir al Dashboard
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
    
    // Llenar detalles del éxito
    const formData = new FormData(document.getElementById('paymentForm'));
    document.getElementById('successPlan').textContent = document.querySelector('.plan-name span').textContent;
    document.getElementById('successEmail').textContent = formData.get('email');
    document.getElementById('successDate').textContent = new Date().toLocaleDateString('es-ES');
    
    // Mostrar notificación
    showNotification('¡Pago procesado con éxito!', 'success');
}

// Cerrar modal de éxito
function closeSuccessModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Sistema de notificaciones (copiado del script principal)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#dc2626',
        warning: '#fbbf24',
        info: '#3b82f6'
    };
    return colors[type] || colors.info;
}

// Agregar estilos CSS para las notificaciones
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .success-content {
        text-align: center;
    }
    
    .success-icon {
        font-size: 4rem;
        color: #10b981;
        margin-bottom: 1rem;
    }
    
    .success-details {
        background: #f8fafc;
        padding: 1rem;
        border-radius: 8px;
        margin: 1rem 0;
        text-align: left;
    }
    
    .success-details p {
        margin: 0.5rem 0;
        color: #374151;
    }
`;
document.head.appendChild(notificationStyles);
