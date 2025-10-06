// Funcionalidades específicas para la página de descarga gratuita

document.addEventListener('DOMContentLoaded', function() {
    // Configurar animaciones de entrada
    setupAnimations();
    
    // Configurar FAQ
    setupFAQ();
    
    // Configurar barra de progreso
    setupProgressBar();
});

// Función principal de descarga gratuita
function downloadFreeApp() {
    // Detectar sistema operativo
    const os = detectOperatingSystem();
    
    // Mostrar notificación de descarga iniciada
    showNotification('Iniciando descarga de POS Pro...', 'info');
    
    // Simular descarga con barra de progreso
    simulateDownload(os);
}

// Detectar sistema operativo
function detectOperatingSystem() {
    const userAgent = navigator.userAgent;
    
    if (userAgent.indexOf('Win') !== -1) {
        return 'windows';
    } else if (userAgent.indexOf('Mac') !== -1) {
        return 'macos';
    } else if (userAgent.indexOf('Linux') !== -1) {
        return 'linux';
    } else {
        return 'windows'; // Por defecto
    }
}

// Simular descarga
function simulateDownload(os) {
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (!progressBar || !progressText) return;
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Descarga completada
            progressText.textContent = '¡Descarga completada!';
            showDownloadSuccess(os);
        } else {
            progressBar.style.width = progress + '%';
            progressText.textContent = `Descargando... ${Math.round(progress)}%`;
        }
    }, 200);
}

// Mostrar éxito de descarga
function showDownloadSuccess(os) {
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
                <h3>¡Descarga Completada!</h3>
                <p>POS Pro se ha descargado exitosamente en tu dispositivo.</p>
                
                <div class="download-instructions">
                    <h4>Próximos pasos:</h4>
                    <ol>
                        <li>Busca el archivo descargado en tu carpeta de descargas</li>
                        <li>Ejecuta el instalador como administrador</li>
                        <li>Sigue el asistente de instalación</li>
                        <li>¡Comienza a usar POS Pro!</li>
                    </ol>
                </div>
                
                <div class="download-file-info">
                    <p><strong>Archivo:</strong> POS_Pro_Free_${os.toUpperCase()}.exe</p>
                    <p><strong>Tamaño:</strong> 45.2 MB</p>
                    <p><strong>Versión:</strong> 2.1.0</p>
                </div>
                
                <div class="download-actions">
                    <button class="btn btn-primary" onclick="openDownloadFolder()">
                        <i class="fas fa-folder-open"></i>
                        Abrir Carpeta de Descargas
                    </button>
                    <button class="btn btn-secondary" onclick="closeDownloadSuccess()">
                        <i class="fas fa-times"></i>
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
    
    // Mostrar notificación de éxito
    showNotification('¡Descarga completada! Revisa tu carpeta de descargas.', 'success');
}

// Abrir carpeta de descargas
function openDownloadFolder() {
    // En un entorno real, esto abriría la carpeta de descargas
    // Por ahora, solo mostramos un mensaje
    showNotification('Carpeta de descargas abierta', 'info');
}

// Cerrar modal de éxito de descarga
function closeDownloadSuccess() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Mostrar requisitos del sistema
function showSystemRequirements() {
    const modal = document.getElementById('systemRequirementsModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Animación de entrada
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}

// Cerrar modal de requisitos del sistema
function closeSystemRequirements() {
    const modal = document.getElementById('systemRequirementsModal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Configurar FAQ
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            // Configurar altura inicial
            answer.style.maxHeight = '0px';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease';
        }
    });
}

// Alternar FAQ
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = element.querySelector('i');
    
    if (answer) {
        const isOpen = answer.style.maxHeight !== '0px';
        
        if (isOpen) {
            answer.style.maxHeight = '0px';
            icon.className = 'fas fa-chevron-down';
        } else {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            icon.className = 'fas fa-chevron-up';
        }
    }
}

// Configurar barra de progreso
function setupProgressBar() {
    const progressBar = document.querySelector('.progress-fill');
    if (progressBar) {
        progressBar.style.width = '0%';
    }
}

// Configurar animaciones
function setupAnimations() {
    // Animación de entrada para las tarjetas de características
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Animación para los pasos del proceso
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            step.style.transition = 'all 0.6s ease';
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
        }, (index * 200) + 500);
    });
}

// Sistema de notificaciones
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
    
    // Auto-remover después de 5 segundos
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

// Cerrar modales al hacer clic fuera
window.addEventListener('click', function(event) {
    const systemModal = document.getElementById('systemRequirementsModal');
    
    if (event.target === systemModal) {
        closeSystemRequirements();
    }
});

// Agregar estilos CSS para las notificaciones y animaciones
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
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
    
    .download-hero {
        background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    }
    
    .download-badges {
        display: flex;
        gap: 1rem;
        margin: 2rem 0;
        flex-wrap: wrap;
    }
    
    .download-badge {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--bg-white);
        padding: 0.75rem 1rem;
        border-radius: 8px;
        box-shadow: var(--shadow);
        font-size: 0.875rem;
        color: var(--text-dark);
        border: 2px solid transparent;
        transition: all 0.3s ease;
    }
    
    .download-badge:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
        border-color: var(--primary-color);
    }
    
    .download-badge i {
        color: var(--primary-color);
        font-size: 1.125rem;
    }
    
    .download-illustration {
        position: relative;
        width: 300px;
        height: 200px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
    }
    
    .download-illustration i {
        font-size: 4rem;
        color: var(--primary-color);
    }
    
    .download-progress {
        width: 200px;
        text-align: center;
    }
    
    .progress-bar {
        width: 100%;
        height: 8px;
        background: var(--border-color);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 0.5rem;
    }
    
    .progress-fill {
        height: 100%;
        background: var(--primary-color);
        width: 0%;
        transition: width 0.3s ease;
    }
    
    .progress-text {
        font-size: 0.875rem;
        color: var(--text-light);
    }
    
    .free-features {
        background: var(--bg-white);
    }
    
    .download-process {
        background: var(--bg-light);
    }
    
    .process-steps {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        max-width: 900px;
        margin: 0 auto;
    }
    
    .process-step {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.5rem;
        background: var(--bg-white);
        border-radius: 12px;
        box-shadow: var(--shadow);
        border: 2px solid transparent;
        transition: all 0.3s ease;
    }
    
    .process-step:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-lg);
        border-color: var(--primary-color);
    }
    
    .step-number {
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.125rem;
        flex-shrink: 0;
    }
    
    .step-content h3 {
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
    
    .step-content p {
        color: var(--text-light);
        line-height: 1.6;
    }
    
    .system-requirements {
        background: var(--bg-white);
    }
    
    .requirements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
    }
    
    .requirements-card {
        background: var(--bg-white);
        padding: 2rem;
        border-radius: 12px;
        box-shadow: var(--shadow);
        border: 2px solid transparent;
        transition: all 0.3s ease;
    }
    
    .requirements-card:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-lg);
        border-color: var(--primary-color);
    }
    
    .requirements-card h3 {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 1.5rem;
        color: var(--text-dark);
    }
    
    .requirements-card h3 i {
        color: var(--primary-color);
        font-size: 1.25rem;
    }
    
    .requirements-card ul {
        list-style: none;
    }
    
    .requirements-card li {
        padding: 0.5rem 0;
        color: var(--text-light);
        border-bottom: 1px solid var(--border-color);
    }
    
    .requirements-card li:last-child {
        border-bottom: none;
    }
    
    .faq-section {
        background: var(--bg-light);
    }
    
    .faq-container {
        max-width: 800px;
        margin: 0 auto;
    }
    
    .faq-item {
        background: var(--bg-white);
        border-radius: 12px;
        margin-bottom: 1rem;
        box-shadow: var(--shadow);
        overflow: hidden;
    }
    
    .faq-question {
        padding: 1.5rem;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: background 0.3s ease;
    }
    
    .faq-question:hover {
        background: var(--bg-light);
    }
    
    .faq-question h3 {
        margin: 0;
        color: var(--text-dark);
        font-size: 1.125rem;
    }
    
    .faq-question i {
        color: var(--primary-color);
        transition: transform 0.3s ease;
    }
    
    .faq-answer {
        padding: 0 1.5rem 1.5rem;
        color: var(--text-light);
        line-height: 1.6;
    }
    
    .download-cta {
        background: var(--gradient);
        color: white;
        text-align: center;
    }
    
    .cta-content h2 {
        font-size: 2.5rem;
        font-weight: 700;
        margin-bottom: 1rem;
    }
    
    .cta-content p {
        font-size: 1.25rem;
        margin-bottom: 2rem;
        opacity: 0.9;
    }
    
    .cta-note {
        font-size: 0.875rem;
        opacity: 0.8;
        margin-top: 1rem;
    }
    
    .requirements-detail {
        text-align: left;
        margin: 2rem 0;
    }
    
    .requirement-category {
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: var(--bg-light);
        border-radius: 8px;
    }
    
    .requirement-category h4 {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
    
    .requirement-category h4 i {
        color: var(--primary-color);
    }
    
    .requirement-category p {
        color: var(--text-light);
        margin: 0;
    }
    
    .download-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 2rem;
        flex-wrap: wrap;
    }
    
    .download-file-info {
        background: var(--bg-light);
        padding: 1rem;
        border-radius: 8px;
        margin: 1rem 0;
        text-align: left;
    }
    
    .download-file-info p {
        margin: 0.5rem 0;
        color: var(--text-dark);
    }
    
    .download-instructions {
        text-align: left;
        margin: 1.5rem 0;
    }
    
    .download-instructions h4 {
        margin-bottom: 1rem;
        color: var(--text-dark);
    }
    
    .download-instructions ol {
        padding-left: 1.5rem;
        color: var(--text-light);
    }
    
    .download-instructions li {
        margin-bottom: 0.5rem;
        line-height: 1.6;
    }
    
    @media (max-width: 768px) {
        .download-badges {
            flex-direction: column;
            align-items: center;
        }
        
        .process-steps {
            grid-template-columns: 1fr;
        }
        
        .requirements-grid {
            grid-template-columns: 1fr;
        }
        
        .download-actions {
            flex-direction: column;
            align-items: center;
        }
        
        .cta-content h2 {
            font-size: 2rem;
        }
    }
`;

document.head.appendChild(additionalStyles);
