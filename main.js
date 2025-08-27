// Main application logic (업데이트된 버전)
window.currentDocument = window.currentDocument || null;
window.settings = window.settings || {
    schoolName: '',
    geminiApiKey: '',
    defaultTeacher: ''
};

// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem('schoolDocSettings');
    if (saved) {
        window.settings = JSON.parse(saved);
        
        // 안전하게 요소 존재 확인 후 값 설정
        const schoolNameEl = document.getElementById('schoolName');
        const geminiApiKeyEl = document.getElementById('geminiApiKey');
        const defaultTeacherEl = document.getElementById('defaultTeacher');
        
        if (schoolNameEl) schoolNameEl.value = window.settings.schoolName || '';
        if (geminiApiKeyEl) geminiApiKeyEl.value = window.settings.geminiApiKey || '';
        if (defaultTeacherEl) defaultTeacherEl.value = window.settings.defaultTeacher || '';
    }
}

// Save settings to localStorage
function saveSettings() {
    window.settings.schoolName = document.getElementById('schoolName').value;
    window.settings.geminiApiKey = document.getElementById('geminiApiKey').value;
    window.settings.defaultTeacher = document.getElementById('defaultTeacher').value;
    
    localStorage.setItem('schoolDocSettings', JSON.stringify(window.settings));
    closeSettings();
    
    showNotification('설정이 저장되었습니다.', 'success');
    
    // Update current form if school name is set
    if (window.settings.schoolName && window.currentDocument) {
        updateFormWithSettings();
    }
}

// Update form with saved settings
function updateFormWithSettings() {
    if (window.settings.schoolName) {
        const schoolInputs = document.querySelectorAll('input[name="school"]');
        schoolInputs.forEach(input => {
            if (!input.value) {
                input.value = window.settings.schoolName;
            }
        });
    }
    
    if (window.settings.defaultTeacher) {
        const teacherInputs = document.querySelectorAll('input[name="teacher"], input[name="instructor"]');
        teacherInputs.forEach(input => {
            if (!input.value) {
                input.value = window.settings.defaultTeacher;
            }
        });
    }
}

// Open settings modal
function openSettings() {
    document.getElementById('settingsOverlay').style.display = 'flex';
    document.getElementById('schoolName').focus();
}

// Close settings modal
function closeSettings() {
    document.getElementById('settingsOverlay').style.display = 'none';
}

// Show notification with improved error handling
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) {
        console.warn('Notification element not found');
        return;
    }
    
    // Clear any existing timeout
    if (window.notificationTimeout) {
        clearTimeout(window.notificationTimeout);
    }
    
    // Reset notification state
    notification.classList.remove('show');
    notification.className = 'notification'; // Reset all classes
    
    // Set new content and class
    notification.textContent = message;
    notification.classList.add(type, 'show');
    
    // Set timeout to hide notification
    window.notificationTimeout = setTimeout(() => {
        if (notification) {
            notification.classList.remove('show');
            // Clear content after animation
            setTimeout(() => {
                if (notification) {
                    notification.textContent = '';
                    notification.className = 'notification';
                }
            }, 300); // Wait for CSS transition to complete
        }
    }, 4000);
}

// Select document type
// Go to home page
function goHome() {
    window.currentDocument = null;
    
    // Update active menu (remove all active states)
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active state to home button
    const homeButton = document.querySelector('.home-menu');
    if (homeButton) {
        homeButton.classList.add('active');
    }
    
    // Show dashboard content
    const formContainer = document.getElementById('documentForm');
    formContainer.innerHTML = renderDashboard();
    
    // Initialize dashboard
    initializeDashboard();
    
    // Hide print/PDF buttons on home screen
    let printBtn = document.querySelector('button[onclick="printDocument()"]');
    let pdfBtn = document.querySelector('button[onclick="downloadPDF()"]');
    if (printBtn && pdfBtn) {
        printBtn.style.display = 'none';
        pdfBtn.style.display = 'none';
        printBtn.disabled = true;
        pdfBtn.disabled = true;
    }
    
    // Clear preview
    document.getElementById('documentPreview').innerHTML = `
        <div class="text-center py-12 text-gray-500">
            <p>문서 미리보기 (PDF 생성용)</p>
        </div>
    `;
}

function selectDocument(docType) {
    window.currentDocument = docType;
    
    // Update active menu item
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate the clicked menu item
    if (event && event.target) {
        const menuItem = event.target.closest('.menu-item');
        if (menuItem) {
            menuItem.classList.add('active');
        }
    }
    
    // Load appropriate form
    const formContainer = document.getElementById('documentForm');
    let formHTML = '';
    
    switch(docType) {
        case 'classmanage':
            formHTML = getClassManageForm();
            break;
        case 'absence':
            formHTML = getAbsenceForm();
            break;
        case 'meal':
            formHTML = getMealForm();
            break;
        case 'afterschool':
            formHTML = getAfterschoolForm();
            break;
        case 'volunteer':
            formHTML = getVolunteerForm();
            break;
        case 'creative':
            selectCreativeDocument();
            return;
        case 'board':
            selectBoardDocument();
            return;
    }
    
    formContainer.innerHTML = formHTML;
    
    // Show print/PDF buttons for document screens
    let printBtn = document.querySelector('button[onclick="printDocument()"]');
    let pdfBtn = document.querySelector('button[onclick="downloadPDF()"]');
    if (printBtn && pdfBtn) {
        printBtn.style.display = 'inline-flex';
        pdfBtn.style.display = 'inline-flex';
    }
    
    // 각 문서별 초기화 함수 호출
    if (docType === 'classmanage' && typeof initializeClassManage === 'function') {
        initializeClassManage();
    } else if (docType === 'absence' && typeof initializeAbsenceForm === 'function') {
        initializeAbsenceForm();
    } else if (docType === 'meal' && typeof initializeMealForm === 'function') {
        initializeMealForm();
    }
    
    // Clear preview
    document.getElementById('documentPreview').innerHTML = `
        <div class="text-center py-12 text-gray-500">
            <i class="fas fa-edit text-4xl mb-4" style="color: var(--krds-gray-400);"></i>
            <p>양식을 작성해주세요.</p>
        </div>
    `;
    
    // Disable buttons
    printBtn = document.querySelector('button[onclick="printDocument()"]');
    pdfBtn = document.querySelector('button[onclick="downloadPDF()"]');
    if (printBtn && pdfBtn) {
        printBtn.disabled = true;
        pdfBtn.disabled = true;
    }
    
    // Update form with settings
    setTimeout(() => {
        updateFormWithSettings();
    }, 100);
}

// Generate document preview
function generatePreview() {
    const form = document.querySelector('#documentForm form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    let previewHTML = '';
    
    switch(window.currentDocument) {
        case 'absence':
            previewHTML = generateAbsencePreview(data);
            break;
        case 'afterschool':
            previewHTML = generateAfterschoolPreview(data);
            break;
        case 'volunteer':
            previewHTML = generateVolunteerPreview(data);
            break;
    }
    
    // 숨겨진 미리보기 영역에 HTML 설정 (PDF 생성용)
    document.getElementById('documentPreview').innerHTML = previewHTML;
    
    // Enable buttons
    printBtn = document.querySelector('button[onclick="printDocument()"]');
    pdfBtn = document.querySelector('button[onclick="downloadPDF()"]');
    if (printBtn && pdfBtn) {
        printBtn.disabled = false;
        pdfBtn.disabled = false;
    }
    
    showNotification('문서가 생성되었습니다. 이제 인쇄 또는 PDF 다운로드가 가능합니다.', 'success');
}

// Print document
function printDocument() {
    if (!window.currentDocument) {
        showNotification('먼저 문서를 생성해주세요.', 'warning');
        return;
    }
    
    window.print();
}

// Download PDF
async function downloadPDF() {
    if (!window.currentDocument) {
        showNotification('먼저 문서를 생성해주세요.', 'warning');
        return;
    }
    
    try {
        showNotification('PDF를 생성 중입니다...', 'info');
        
        const element = document.getElementById('documentPreview');
        
        // Create canvas from element
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            width: element.scrollWidth,
            height: element.scrollHeight
        });
        
        const imgData = canvas.toDataURL('image/png');
        
        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 295; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        
        let position = 0;
        
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        // Generate filename
        const now = new Date();
        const dateStr = now.getFullYear() + 
                       String(now.getMonth() + 1).padStart(2, '0') + 
                       String(now.getDate()).padStart(2, '0');
        
        let filename = '';
        const form = document.querySelector('#documentForm form');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        switch(window.currentDocument) {
            case 'absence':
                filename = `결석계_${data.studentName || '미상'}_${dateStr}.pdf`;
                break;
            case 'afterschool':
                filename = `방과후학교지도계획서_${data.programName || '미상'}_${dateStr}.pdf`;
                break;
            case 'volunteer':
                filename = `봉사활동확인서_${data.studentName || '미상'}_${dateStr}.pdf`;
                break;
        }
        
        pdf.save(filename);
        showNotification('PDF가 다운로드되었습니다.', 'success');
        
    } catch (error) {
        console.error('PDF generation error:', error);
        showNotification('PDF 생성 중 오류가 발생했습니다.', 'error');
    }
}

// Save document data to localStorage
function saveDocumentData(docType, data) {
    const key = `schoolDoc_${docType}_data`;
    localStorage.setItem(key, JSON.stringify(data));
}

// Load document data from localStorage
function loadDocumentData(docType) {
    const key = `schoolDoc_${docType}_data`;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : null;
}

// Auto-save form data
function setupAutoSave() {
    const form = document.querySelector('#documentForm form');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (window.currentDocument) {
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                saveDocumentData(window.currentDocument, data);
            }
        });
    });
}

// Load saved form data
function loadSavedFormData() {
    if (!window.currentDocument) return;
    
    const savedData = loadDocumentData(window.currentDocument);
    if (!savedData) return;
    
    const form = document.querySelector('#documentForm form');
    if (!form) return;
    
    Object.keys(savedData).forEach(key => {
        const input = form.querySelector(`[name="${key}"]`);
        if (input) {
            if (input.type === 'checkbox' || input.type === 'radio') {
                input.checked = savedData[key] === 'on' || savedData[key] === input.value;
            } else {
                input.value = savedData[key];
            }
        }
    });
}

// Clear saved form data
function clearSavedData() {
    if (!window.currentDocument) return;
    
    const key = `schoolDoc_${window.currentDocument}_data`;
    localStorage.removeItem(key);
    showNotification('저장된 데이터를 삭제했습니다.', 'info');
}

// Add event listeners for modal close
document.addEventListener('DOMContentLoaded', function() {
    // Initialize home screen with dashboard
    goHome();
    
    // Initialize home button as active
    const homeButton = document.querySelector('.home-menu');
    if (homeButton) {
        homeButton.classList.add('active');
    }
    
    // Close modal when clicking overlay
    document.getElementById('settingsOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeSettings();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeSettings();
        }
    });
    
    // Load settings
    loadSettings();
});

// Utility functions
function formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
}

function formatDateTime(date, time) {
    if (!date) return '';
    const formatted = formatDate(date);
    if (time) {
        return formatted + ' ' + time;
    }
    return formatted;
}

function calculateDays(startDate, endDate) {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
}

// Show coming soon message for volunteer service
function showComingSoon() {
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    // Create modal content
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: white;
        border-radius: 16px;
        padding: 40px;
        text-align: center;
        max-width: 400px;
        margin: 20px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;
    
    modal.innerHTML = `
        <div style="font-size: 48px; color: #3182F6; margin-bottom: 20px;">
            <i class="fas fa-tools"></i>
        </div>
        <h2 style="font-size: 24px; font-weight: bold; color: #191F28; margin-bottom: 12px;">
            준비 중입니다
        </h2>
        <p style="color: #6B7684; line-height: 1.6; margin-bottom: 24px;">
            봉사활동 확인서 기능은 현재 개발 중입니다.<br>
            조금만 기다려 주세요!
        </p>
        <button onclick="this.closest('.coming-soon-overlay').remove()" 
                style="background: #3182F6; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: 500; cursor: pointer; transition: background 0.2s;">
            확인
        </button>
    `;
    
    overlay.className = 'coming-soon-overlay';
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Close modal when clicking overlay
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
}

// Export functions for external use
window.goHome = goHome;
window.selectDocument = selectDocument;
window.generatePreview = generatePreview;
window.printDocument = printDocument;
window.downloadPDF = downloadPDF;
window.openSettings = openSettings;
window.closeSettings = closeSettings;
window.saveSettings = saveSettings;
window.showComingSoon = showComingSoon;