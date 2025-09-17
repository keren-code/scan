document.addEventListener('DOMContentLoaded', function() {
    const lotesContainer = document.getElementById('lotes-container');
    const edicionModal = new bootstrap.Modal(document.getElementById('edicionModal'));
    let currentLoteId = null;
    
    // Generar 10 lotes
    function generarLotes() {
        for (let i = 1; i <= 10; i++) {
            const loteHTML = `
                <div class="col-md-4 col-sm-6 col-12">
                    <div class="lote-container">
                        <div class="card lote-card">
                            <div class="card-header lote-header">
                                Lote ${i}
                            </div>
                            <div class="card-body lote-body">
                                <div class="lote-contenido">
                                    <p class="text-muted">Espacio publicitario 150x150 px</p>
                                    <p><strong>Ubicación:</strong> Página principal</p>
                                    <p><strong>Visibilidad:</strong> 30 días</p>
                                    <button class="btn btn-vender mt-3" data-lote-id="${i}">VENDER ESTE LOTE</button>
                                </div>
                            </div>
                        </div>
                        <div class="lote-status right">EN VENTA</div>
                    </div>
                </div>
            `;
            lotesContainer.innerHTML += loteHTML;
        }
        
        // Añadir event listeners a los botones
        document.querySelectorAll('.btn-vender').forEach(btn => {
            btn.addEventListener('click', function() {
                currentLoteId = this.getAttribute('data-lote-id');
                abrirModalEdicion(currentLoteId);
            });
        });
    }
    
    // Abrir modal de edición
    function abrirModalEdicion(loteId) {
        document.getElementById('lote-id').value = loteId;
        document.getElementById('lote-numero').textContent = loteId;
        
        // Limpiar formulario
        document.getElementById('edicionForm').reset();
        document.getElementById('preview-image').src = '';
        document.getElementById('preview-image').style.display = 'none';
        document.getElementById('no-image-text').style.display = 'block';
        
        edicionModal.show();
    }
    
    // Manejar la subida de imagen
    const uploadArea = document.getElementById('upload-area');
    const logoUpload = document.getElementById('logo-upload');
    const previewImage = document.getElementById('preview-image');
    const noImageText = document.getElementById('no-image-text');
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#e3f2fd';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.backgroundColor = '#f8f9fa';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#f8f9fa';
        
        if (e.dataTransfer.files.length) {
            logoUpload.files = e.dataTransfer.files;
            mostrarVistaPrevia(e.dataTransfer.files[0]);
        }
    });
    
    logoUpload.addEventListener('change', () => {
        if (logoUpload.files.length) {
            mostrarVistaPrevia(logoUpload.files[0]);
        }
    });
    
    function mostrarVistaPrevia(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            noImageText.style.display = 'none';
        };
        
        reader.readAsDataURL(file);
    }
    
    // Guardar cambios
    document.getElementById('guardar-cambios').addEventListener('click', function() {
        const loteId = document.getElementById('lote-id').value;
        const nombreEmpresa = document.getElementById('nombre-empresa').value;
        const urlEmpresa = document.getElementById('url-empresa').value;
        const descripcion = document.getElementById('descripcion').value;
        const logoFile = logoUpload.files[0];
        
        if (!nombreEmpresa || !urlEmpresa || !logoFile) {
            alert('Por favor complete todos los campos obligatorios');
            return;
        }
        
        // Leer la imagen como URL
        const reader = new FileReader();
        reader.onload = function(e) {
            // Actualizar el lote correspondiente
            const loteContainer = document.querySelector(`.btn-vender[data-lote-id="${loteId}"]`).closest('.lote-container');
            
            // Cambiar el contenido del lote
            const loteCard = loteContainer.querySelector('.lote-card');
            loteCard.innerHTML = `
                <div class="card-header lote-header">
                    Lote ${loteId}
                </div>
                <div class="card-body lote-body">
                    <div class="lote-contenido">
                        <img src="${e.target.result}" alt="${nombreEmpresa}" class="logo-publicado" 
                             onclick="window.open('${urlEmpresa}', '_blank')">
                        <div class="empresa-info">${nombreEmpresa}</div>
                        ${descripcion ? `<div class="descripcion-empresa">${descripcion}</div>` : ''}
                    </div>
                </div>
            `;
            
            // Añadir etiqueta de OCUPADO a la izquierda
            const statusLeft = document.createElement('div');
            statusLeft.className = 'lote-status left';
            statusLeft.textContent = 'OCUPADO';
            loteContainer.appendChild(statusLeft);
            
            // Eliminar etiqueta de EN VENTA si existe
            const existingRightStatus = loteContainer.querySelector('.lote-status.right');
            if (existingRightStatus) {
                existingRightStatus.remove();
            }
            
            // Cerrar el modal
            edicionModal.hide();
            
            alert(`¡Lote ${loteId} publicado exitosamente para ${nombreEmpresa}!`);
        };
        
        reader.readAsDataURL(logoFile);
    });
    
    // Inicializar la generación de lotes
    generarLotes();
});