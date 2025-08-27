// 창체동아리 활동계획서 관련 기능
function selectCreativeDocument() {
    window.currentDocument = 'creative';
    
    // Update active menu item
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate the clicked menu item
    const menuItem = document.querySelector('.menu-item[onclick*="creative"]');
    if (menuItem) {
        menuItem.classList.add('active');
    }
    
    loadCreativeForm();
    
    // Enable PDF download button
    const pdfButton = document.querySelector('button[onclick="downloadPDF()"]');
    if (pdfButton) {
        pdfButton.disabled = false;
        pdfButton.onclick = () => exportCreativePDF();
    }
    
    // Enable print button
    const printButton = document.querySelector('button[onclick="printDocument()"]');
    if (printButton) {
        printButton.disabled = false;
        printButton.onclick = () => printCreativeDocument();
    }
}

// 창체동아리 활동계획서 폼 로드
function loadCreativeForm() {
    const formContainer = document.getElementById('documentForm');
    
    formContainer.innerHTML = `
        <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-bold text-gray-900">창체 동아리 활동계획서</h3>
                <div class="flex gap-2">
                    <button onclick="openCreativeSmartGenerate()" class="bg-toss-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        <i class="fas fa-magic mr-2"></i>스마트 생성
                    </button>
                    <button onclick="exportCreativePDF()" class="bg-toss-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        <i class="fas fa-download mr-2"></i>PDF 내보내기
                    </button>
                </div>
            </div>
            
            <form id="creativeForm" onsubmit="event.preventDefault(); generateCreativePreview();">
                <div class="form-section">
                    <h4 class="form-section-title">기본 정보</h4>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label class="toss-label" for="creativeClubName">동아리명</label>
                            <input type="text" id="creativeClubName" name="clubName" class="toss-input" placeholder="동아리명을 입력하세요">
                        </div>
                        <div class="form-group">
                            <label class="toss-label" for="creativeTeacher">지도교사</label>
                            <input type="text" id="creativeTeacher" name="teacher" class="toss-input" placeholder="지도교사명을 입력하세요">
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label class="toss-label">대상학년별 참여학생수</label>
                            <div class="grid grid-cols-3 gap-4">
                                <div>
                                    <label class="toss-label text-sm">1학년</label>
                                    <input type="number" id="creativeGrade1" name="grade1" class="toss-input" placeholder="인원" min="0" max="50">
                                </div>
                                <div>
                                    <label class="toss-label text-sm">2학년</label>
                                    <input type="number" id="creativeGrade2" name="grade2" class="toss-input" placeholder="인원" min="0" max="50">
                                </div>
                                <div>
                                    <label class="toss-label text-sm">3학년</label>
                                    <input type="number" id="creativeGrade3" name="grade3" class="toss-input" placeholder="인원" min="0" max="50">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <div class="form-section-title">프로그램 내용</div>
                    <div class="form-group">
                        <div class="flex items-center justify-between mb-3">
                            <label for="creativeGoals" class="toss-label">
                                프로그램 개요 <span style="color: var(--toss-danger);">*</span>
                            </label>
                            <button type="button" onclick="openGoalsSmartGenerate()" class="smart-btn" title="프로그램 정보를 바탕으로 스마트하게 내용을 생성합니다">
                                <i class="fas fa-sparkles icon"></i>
                                스마트 생성
                            </button>
                        </div>
                        <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                            <p class="text-sm" style="color: var(--toss-primary-dark);">
                                <i class="fas fa-lightbulb mr-2" aria-hidden="true"></i>
                                동아리명과 대상학년을 먼저 입력하시면 더 정확한 내용이 생성됩니다.
                            </p>
                        </div>
                        <textarea id="creativeGoals" name="goals" class="toss-textarea" placeholder="프로그램의 목표와 내용을 입력하세요" required aria-required="true" style="min-height: 140px;"></textarea>
                    </div>
                </div>
                
                <div class="form-section">
                    <h4 class="form-section-title">수업 정보</h4>
                    
                    <div class="form-row">
                        <div class="form-group form-group-checkbox">
                            <label class="toss-label">수업요일 <span style="color: var(--toss-danger);">*</span></label>
                            <div class="grid grid-cols-5 gap-3 mb-3">
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="월" onchange="updateCreativeClassDays()">
                                    <span>월</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="화" onchange="updateCreativeClassDays()">
                                    <span>화</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="수" onchange="updateCreativeClassDays()">
                                    <span>수</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="목" onchange="updateCreativeClassDays()">
                                    <span>목</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="금" onchange="updateCreativeClassDays()">
                                    <span>금</span>
                                </label>
                            </div>
                            <input type="hidden" id="creative-days" name="classDay" required>
                            <p class="text-sm" style="color: var(--toss-gray-600);">
                                <i class="fas fa-info-circle mr-1" aria-hidden="true"></i>
                                복수 선택 가능 (예: 월, 수요일 수업)
                            </p>
                        </div>
                        <div class="form-group">
                            <label class="toss-label">시간 *</label>
                            <input type="text" id="creativeTime" name="time" class="toss-input" placeholder="예: 14:00~15:40">
                        </div>
                        <div class="form-group">
                            <label class="toss-label">지도장소 *</label>
                            <input type="text" id="creativeLocation" name="location" class="toss-input" placeholder="예: 컴퓨터실">
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label class="toss-label">수업 시작일 *</label>
                            <input type="date" id="creativeStart" name="startDate" class="toss-input" 
                                   value="" onchange="calculateCreativeTotalSessions()">
                        </div>
                        <div class="form-group">
                            <label class="toss-label">수업 종료일 *</label>
                            <input type="date" id="creativeEnd" name="endDate" class="toss-input" 
                                   value="" onchange="calculateCreativeTotalSessions()">
                        </div>
                        <div class="form-group">
                            <label class="toss-label">총 차시 수 *</label>
                            <input type="number" id="creativeSessions" name="totalSessions" class="toss-input" 
                                   placeholder="예: 16" min="1" max="50" onchange="generateCreativeSessionsFromCount()">
                            <div class="text-xs text-gray-500 mt-1">
                                <i class="fas fa-calculator mr-1"></i>자동 계산되거나 직접 입력 가능
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <div class="flex items-center justify-between mb-6">
                        <div class="flex-1">
                            <div class="form-section-title" style="border-bottom: 2px solid var(--toss-primary); padding-bottom: 8px; margin-bottom: 8px;">차시별 세부 계획</div>
                            <p class="text-sm mt-2" style="color: var(--toss-gray-600);">각 차시별 주제와 세부 내용을 관리하세요</p>
                        </div>
                        <button type="button" onclick="autoGenerateCreativeSessions()" class="smart-btn" title="프로그램 정보를 바탕으로 체계적인 차시별 계획을 생성합니다">
                            <i class="fas fa-sparkles icon"></i>
                            스마트 생성
                        </button>
                    </div>
                    
                    <div class="flex gap-3 mb-6">
                        <button type="button" onclick="addCreativeSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-plus mr-1"></i>차시 추가
                        </button>
                        <button type="button" onclick="removeCreativeSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-minus mr-1"></i>차시 삭제
                        </button>
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                        <p class="text-sm" style="color: var(--toss-primary-dark);">
                            <i class="fas fa-info-circle mr-2" aria-hidden="true"></i>
                            동아리명, 수업기간, 수업요일을 입력하시면 차시별 주제와 세부내용이 자동 생성됩니다.
                        </p>
                    </div>
                    
                    <div id="sessionPlanContainer" class="space-y-6">
                        <!-- 차시별 계획이 여기에 동적으로 생성됩니다 -->
                    </div>
                </div>
                
                <div class="flex gap-4 pt-8 border-t" style="border-color: var(--toss-gray-200);">
                    <button type="submit" class="toss-button-primary">
                        <i class="fas fa-file-text mr-2" aria-hidden="true"></i>
                        문서 생성하기
                    </button>
                    <button type="button" onclick="uploadCreativeToGoogleSheets()" class="toss-button-google">
                        <i class="fab fa-google mr-2" aria-hidden="true"></i>
                        구글 시트 업로드
                    </button>
                    <button type="button" onclick="changeCreativeGoogleSheetsUrl()" class="toss-button-secondary">
                        <i class="fas fa-link mr-2" aria-hidden="true"></i>
                        링크 변경
                    </button>
                    <button type="button" onclick="clearCreativeSavedData()" class="toss-button-secondary">
                        <i class="fas fa-redo mr-2" aria-hidden="true"></i>
                        입력 초기화
                    </button>
                </div>
                

            </form>
        </div>
    `;
    
    // 폼 요소들에 이벤트 리스너 추가 (자동 저장)
    const formElements = formContainer.querySelectorAll('input, textarea');
    formElements.forEach(element => {
        element.addEventListener('input', saveCreativeData);
    });
    
    // 저장된 데이터 로드
    loadCreativeData();
    
    // 설정에서 학교명 자동 입력
    if (window.settings && window.settings.schoolName) {
        document.getElementById('creativeSchool').value = window.settings.schoolName;
    }
    if (window.settings && window.settings.defaultTeacher) {
        document.getElementById('creativeTeacher').value = window.settings.defaultTeacher;
    }
    
    // 초기 차시별 계획 생성
    setTimeout(() => {
        generateSessionPlan();
    }, 100);
}

// 창체동아리 활동계획서 데이터 저장
function saveCreativeData() {
    const formData = {
        clubName: document.getElementById('creativeClubName')?.value || '',
        teacher: document.getElementById('creativeTeacher')?.value || '',
        grade1: document.getElementById('creativeGrade1')?.value || '',
        grade2: document.getElementById('creativeGrade2')?.value || '',
        grade3: document.getElementById('creativeGrade3')?.value || '',
        goals: document.getElementById('creativeGoals')?.value || '',
        time: document.getElementById('creativeTime')?.value || '',
        location: document.getElementById('creativeLocation')?.value || '',
        startDate: document.getElementById('creativeStart')?.value || '',
        endDate: document.getElementById('creativeEnd')?.value || '',
        totalSessions: document.getElementById('creativeSessions')?.value || ''
    };
    
    try {
        localStorage.setItem('creativeData', JSON.stringify(formData));
        // 차시별 데이터도 저장
        saveSessionData();
        console.log('창체동아리 데이터 저장됨');
    } catch (error) {
        console.error('창체동아리 데이터 저장 오류:', error);
    }
}

// 차시별 계획 데이터 저장
function saveSessionData() {
    const sessionCount = parseInt(document.getElementById('sessionCount')?.value) || 15;
    const sessionData = {};
    
    for (let i = 1; i <= sessionCount; i++) {
        const titleElement = document.getElementById(`sessionTitle${i}`);
        const contentElement = document.getElementById(`sessionContent${i}`);
        
        if (titleElement && contentElement) {
            sessionData[`session${i}`] = {
                title: titleElement.value || '',
                content: contentElement.value || ''
            };
        }
    }
    
    try {
        localStorage.setItem('creativeSessionData', JSON.stringify(sessionData));
    } catch (error) {
        console.error('차시별 데이터 저장 오류:', error);
    }
}

// 창체동아리 활동계획서 데이터 로드
function loadCreativeData() {
    try {
        const savedData = localStorage.getItem('creativeData');
        if (savedData) {
            const data = JSON.parse(savedData);
            
            // 각 필드에 저장된 값 설정
            if (document.getElementById('creativeClubName')) document.getElementById('creativeClubName').value = data.clubName || '';
            if (document.getElementById('creativeTeacher')) document.getElementById('creativeTeacher').value = data.teacher || '';
            if (document.getElementById('creativeGrade1')) document.getElementById('creativeGrade1').value = data.grade1 || '';
            if (document.getElementById('creativeGrade2')) document.getElementById('creativeGrade2').value = data.grade2 || '';
            if (document.getElementById('creativeGrade3')) document.getElementById('creativeGrade3').value = data.grade3 || '';
            if (document.getElementById('creativeGoals')) document.getElementById('creativeGoals').value = data.goals || '';
            if (document.getElementById('creativeTime')) document.getElementById('creativeTime').value = data.time || '';
            if (document.getElementById('creativeLocation')) document.getElementById('creativeLocation').value = data.location || '';
            if (document.getElementById('creativeStart')) document.getElementById('creativeStart').value = data.startDate || new Date().toISOString().split('T')[0];
            if (document.getElementById('creativeEnd')) document.getElementById('creativeEnd').value = data.endDate || '';
            if (document.getElementById('creativeSessions')) document.getElementById('creativeSessions').value = data.totalSessions || '';
            
            // 차시별 계획 데이터 로드
            setTimeout(() => {
                loadSessionData();
                // 저장된 데이터가 없으면 첫 번째 차시 추가
                const sessionContainer = document.getElementById('sessionPlanContainer');
                if (sessionContainer && sessionContainer.children.length === 0) {
                    addCreativeSession();
                }
            }, 100);
        }
    } catch (error) {
        console.error('창체동아리 데이터 로드 오류:', error);
    }
}

// 차시별 계획 데이터 로드
function loadSessionData() {
    try {
        const savedSessionData = localStorage.getItem('creativeSessionData');
        if (savedSessionData) {
            const sessionData = JSON.parse(savedSessionData);
            
            Object.keys(sessionData).forEach(key => {
                const sessionNumber = key.replace('session', '');
                const titleElement = document.getElementById(`sessionTitle${sessionNumber}`);
                const contentElement = document.getElementById(`sessionContent${sessionNumber}`);
                
                if (titleElement && contentElement) {
                    titleElement.value = sessionData[key].title || '';
                    contentElement.value = sessionData[key].content || '';
                }
            });
        }
    } catch (error) {
        console.error('차시별 데이터 로드 오류:', error);
    }
}

// 창체동아리 활동계획서 미리보기 생성
function generateCreativePreview() {
    const data = {
        clubName: document.getElementById('creativeClubName').value || '○○동아리',
        teacher: document.getElementById('creativeTeacher').value || '○○○',
        grade1: document.getElementById('creativeGrade1').value || '0',
        grade2: document.getElementById('creativeGrade2').value || '0',
        grade3: document.getElementById('creativeGrade3').value || '0',
        goals: document.getElementById('creativeGoals').value || '활동 목표를 입력하세요.'
    };
    
    const preview = `
        <div style="font-family: 'Pretendard', sans-serif; max-width: 800px; margin: 0 auto; padding: 40px; line-height: 1.8;">
            <div style="text-align: center; margin-bottom: 40px;">
                <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 20px;">창체 동아리 활동계획서</h1>
                <div style="font-size: 18px; margin-bottom: 10px;">${data.school}</div>
                <div style="font-size: 16px; color: #666;">${data.year}학년도</div>
            </div>
            
            <div style="border: 2px solid #333; padding: 30px; margin-bottom: 30px;">
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                    <tr>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; width: 20%; font-weight: bold;">동아리명</td>
                        <td style="border: 1px solid #666; padding: 10px; width: 30%;">${data.clubName}</td>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; width: 20%; font-weight: bold;">지도교사</td>
                        <td style="border: 1px solid #666; padding: 10px; width: 30%;">${data.teacher}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; font-weight: bold;">1학년</td>
                        <td style="border: 1px solid #666; padding: 10px;">${data.grade1}명</td>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; font-weight: bold;">2학년</td>
                        <td style="border: 1px solid #666; padding: 10px;">${data.grade2}명</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; font-weight: bold;">3학년</td>
                        <td style="border: 1px solid #666; padding: 10px;">${data.grade3}명</td>
                        <td style="border: 1px solid #666; padding: 10px; background-color: #f0f0f0; font-weight: bold;">총 참여학생수</td>
                        <td style="border: 1px solid #666; padding: 10px;">${parseInt(data.grade1 || 0) + parseInt(data.grade2 || 0) + parseInt(data.grade3 || 0)}명</td>
                    </tr>
                </table>
                
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 10px; border-bottom: 2px solid #333; padding-bottom: 5px;">1. 활동 목표</h3>
                    <p style="margin: 0; white-space: pre-wrap;">${data.goals}</p>
                </div>
                
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 10px; border-bottom: 2px solid #333; padding-bottom: 5px;">2. 차시별 활동 계획</h3>
                    <div id="sessionPlanPreview">
                        ${generateSessionPlanPreview()}
                    </div>
                </div>
                

            </div>
            
            <div style="text-align: right; margin-top: 40px;">
                <div style="margin-bottom: 10px;">작성일: ${new Date().toLocaleDateString('ko-KR')}</div>
                <div>지도교사: ${data.teacher} (인)</div>
            </div>
        </div>
    `;
    
    document.getElementById('documentPreview').innerHTML = preview;
    return preview;
}

// 차시별 계획 미리보기 생성
function generateSessionPlanPreview() {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) {
        return '<p style="color: #666; font-style: italic;">차시별 계획을 입력해주세요.</p>';
    }
    
    const sessions = sessionContainer.querySelectorAll('.session-plan');
    if (sessions.length === 0) {
        return '<p style="color: #666; font-style: italic;">차시별 계획을 입력해주세요.</p>';
    }
    
    let previewHtml = '';
    
    sessions.forEach((session, index) => {
        const sessionNum = index + 1;
        const dateInput = session.querySelector('input[type="date"]');
        const topicInput = session.querySelector('input[type="text"]');
        const contentTextarea = session.querySelector('textarea');
        
        const date = dateInput?.value ? new Date(dateInput.value).toLocaleDateString('ko-KR') : '날짜 미입력';
        const topic = topicInput?.value || '주제 미입력';
        const content = contentTextarea?.value || '내용 미입력';
        
        previewHtml += `
            <div style="margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                <h4 style="font-weight: bold; margin-bottom: 5px; color: #333;">
                    ${sessionNum}차시 (${date}) - ${topic}
                </h4>
                <p style="margin: 0; white-space: pre-wrap; color: #555; font-size: 14px;">${content}</p>
            </div>
        `;
    });
    
    return previewHtml;
}

// 창체동아리 활동계획서 PDF 내보내기
function exportCreativePDF() {
    const preview = generateCreativePreview();
    const clubName = document.getElementById('creativeClubName').value || '동아리';
    const year = document.getElementById('creativeYear').value || new Date().getFullYear();
    
    try {
        const element = document.getElementById('documentPreview');
        element.style.display = 'block';
        
        html2canvas(element).then(canvas => {
            const imgData = canvas.getImageData(0, 0, canvas.width, canvas.height);
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            
            let position = 0;
            
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
            
            pdf.save(`${year}년도_${clubName}_창체동아리활동계획서.pdf`);
            element.style.display = 'none';
            showNotification('창체동아리 활동계획서가 PDF로 내보내졌습니다.', 'success');
        });
        
    } catch (error) {
        console.error('PDF 생성 오류:', error);
        showNotification('PDF 생성 중 오류가 발생했습니다.', 'error');
    }
}

// 창체동아리 활동계획서 인쇄
function printCreativeDocument() {
    const preview = generateCreativePreview();
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>창체동아리 활동계획서</title>
            <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.8/dist/web/static/pretendard.css" />
            <style>
                body { margin: 0; padding: 20px; font-family: 'Pretendard', sans-serif; }
                @media print {
                    body { margin: 0; padding: 10mm; }
                }
            </style>
        </head>
        <body>
            ${preview}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// 창체동아리 스마트 생성 모달 열기
function openCreativeSmartGenerate() {
    // 모달이 없으면 생성
    let modal = document.getElementById('creativeSmartModal');
    if (!modal) {
        createCreativeSmartModal();
        modal = document.getElementById('creativeSmartModal');
    }
    
    modal.classList.remove('hidden');
    document.getElementById('creativePrompt').value = '';
    document.getElementById('creativePrompt').focus();
}

// 창체동아리 스마트 생성 모달 닫기
function closeCreativeSmartModal() {
    const modal = document.getElementById('creativeSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 창체동아리 스마트 생성 모달 생성
function createCreativeSmartModal() {
    const modalHtml = `
        <div id="creativeSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">창체 동아리 활동계획서 스마트 생성</h3>
                    <button onclick="closeCreativeSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            동아리 정보 입력 (동아리명, 대상학년, 특성 등)
                        </label>
                        <textarea 
                            id="creativePrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="8" 
                            placeholder="예시: 
- 동아리명: 과학탐구반
- 대상학년: 1-2학년
- 활동 특성: 실험 중심의 탐구활동
- 희망하는 활동 내용: 물리, 화학 실험을 통한 과학적 사고력 향상
- 기타 요구사항: 매주 금요일 7교시, 15주 계획"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeCreativeSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateCreativePlan()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateCreativeBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 창체동아리 차시 추가
function addCreativeSession() {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const currentSessions = sessionContainer.querySelectorAll('.session-plan-card').length;
    const nextSessionNum = currentSessions + 1;
    
    const sessionDiv = document.createElement('div');
    sessionDiv.className = 'session-plan-card border border-gray-200 rounded-lg p-4';
    sessionDiv.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                    <span class="text-white text-sm font-bold">${nextSessionNum}</span>
                </div>
                <h5 class="font-semibold text-gray-800">${nextSessionNum}차시 계획</h5>
            </div>
            <button type="button" onclick="removeSpecificCreativeSession(${nextSessionNum})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                <i class="fas fa-times text-sm"></i>
            </button>
        </div>
        
        <div class="form-row">
            <div class="form-group">
                <label class="toss-label">날짜</label>
                <input type="date" name="sessionDate_${nextSessionNum}" class="toss-input" onchange="saveCreativeData()">
            </div>
            <div class="form-group">
                <label class="toss-label">학습 주제</label>
                <input type="text" name="sessionTitle_${nextSessionNum}" class="toss-input" placeholder="차시 제목을 입력하세요" onchange="saveCreativeData()">
            </div>
        </div>
        
        <div class="form-group">
            <label class="toss-label">세부 내용</label>
            <textarea name="sessionContent_${nextSessionNum}" class="toss-textarea" placeholder="활동 내용을 구체적으로 작성하세요" rows="3" onchange="saveCreativeData()"></textarea>
        </div>
        
        <div class="flex justify-end mt-3">
            <button type="button" onclick="openSessionSmartGenerate(${nextSessionNum})" class="smart-btn text-xs">
                <i class="fas fa-magic icon"></i>스마트 생성
            </button>
        </div>
    `;
    
    sessionContainer.appendChild(sessionDiv);
    calculateCreativeSessionDates();
    updateCreativeSessionNumbers();
}

// 창체동아리 차시 삭제 (마지막 차시)
function removeCreativeSession() {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan-card');
    if (sessions.length > 0) {
        sessions[sessions.length - 1].remove();
        updateCreativeSessionNumbers();
    }
}

// 창체동아리 특정 차시 삭제
function removeSpecificCreativeSession(sessionNum) {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan-card');
    if (sessions.length > sessionNum - 1) {
        sessions[sessionNum - 1].remove();
        updateCreativeSessionNumbers();
        calculateCreativeSessionDates();
    }
}

// 창체동아리 차시 번호 재정렬
function updateCreativeSessionNumbers() {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan-card');
    sessions.forEach((session, index) => {
        const sessionNum = index + 1;
        
        // 제목 업데이트
        const title = session.querySelector('h5');
        const numberBadge = session.querySelector('.w-8.h-8 span');
        if (title) {
            title.textContent = `${sessionNum}차시 계획`;
        }
        if (numberBadge) {
            numberBadge.textContent = sessionNum;
        }
        
        // input name 속성 업데이트
        const dateInput = session.querySelector('input[type="date"]');
        const titleInput = session.querySelector('input[type="text"]');
        const contentTextarea = session.querySelector('textarea');
        
        if (dateInput) dateInput.name = `sessionDate_${sessionNum}`;
        if (titleInput) titleInput.name = `sessionTitle_${sessionNum}`;
        if (contentTextarea) contentTextarea.name = `sessionContent_${sessionNum}`;
        
        // 삭제 버튼 onclick 속성 업데이트
        const deleteBtn = session.querySelector('button[onclick^="removeSpecificCreativeSession"]');
        if (deleteBtn) {
            deleteBtn.setAttribute('onclick', `removeSpecificCreativeSession(${sessionNum})`);
        }
        
        // 스마트 생성 버튼 onclick 속성 업데이트
        const smartBtn = session.querySelector('button[onclick^="openSessionSmartGenerate"]');
        if (smartBtn) {
            smartBtn.setAttribute('onclick', `openSessionSmartGenerate(${sessionNum})`);
        }
    });
}

// 창체동아리 차시별 날짜 자동 계산
function calculateCreativeSessionDates() {
    const startDateInput = document.getElementById('creativeStart');
    const endDateInput = document.getElementById('creativeEnd');
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    
    if (!startDateInput.value || checkboxes.length === 0) return;
    
    const startDate = new Date(startDateInput.value);
    const endDate = endDateInput.value ? new Date(endDateInput.value) : null;
    const selectedDays = Array.from(checkboxes).map(cb => parseInt(getCreativeDayNumber(cb.value)));
    
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const sessionInputs = sessionContainer.querySelectorAll('input[type="date"]');
    if (sessionInputs.length === 0) return;
    
    let sessionDates = [];
    let currentDate = new Date(startDate);
    let maxSearchDays = endDate ? Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 7 : 365; // 최대 검색일 수
    
    // 수업 날짜들을 찾기
    for (let i = 0; i < maxSearchDays && sessionDates.length < sessionInputs.length; i++) {
        const dayOfWeek = currentDate.getDay();
        
        if (selectedDays.includes(dayOfWeek)) {
            // 종료일이 있으면 체크
            if (!endDate || currentDate <= endDate) {
                sessionDates.push(new Date(currentDate));
            }
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // 각 차시의 날짜 입력 필드에 적용
    sessionInputs.forEach((input, index) => {
        if (sessionDates[index] && !input.value) { // 비어있는 필드만 자동 채우기
            const sessionDate = sessionDates[index];
            const year = sessionDate.getFullYear();
            const month = String(sessionDate.getMonth() + 1).padStart(2, '0');
            const day = String(sessionDate.getDate()).padStart(2, '0');
            
            input.value = `${year}-${month}-${day}`;
        }
    });
}

// AI를 사용한 차시별 계획 자동 생성
async function autoGenerateCreativeSessions() {
    const form = document.querySelector('#documentForm form');
    if (!form) {
        showNotification('폼을 찾을 수 없습니다.', 'error');
        return;
    }
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 필수 정보 확인
    const selectedDays = document.querySelectorAll('input[name="classDays"]:checked');
    if (!data.clubName || !data.startDate || selectedDays.length === 0) {
        showNotification('동아리명, 수업 시작일, 수업요일을 먼저 입력해주세요.', 'warning');
        return;
    }
    
    const apiKey = window.settings?.geminiApiKey;
    if (!apiKey) {
        showNotification('Gemini API Key가 설정되지 않았습니다. 설정에서 API Key를 입력해주세요.', 'warning');
        return;
    }
    
    // 총 차시 수 확인 (직접 입력된 값 우선 사용)
    const totalSessionsInput = document.getElementById('creativeSessions');
    let totalSessions = totalSessionsInput ? parseInt(totalSessionsInput.value) : 0;
    
    // 총 차시가 입력되지 않은 경우 자동 계산
    if (!totalSessions || totalSessions <= 0) {
        const startDate = new Date(data.startDate);
        const endDate = data.endDate ? new Date(data.endDate) : new Date(startDate.getTime() + (12 * 7 * 24 * 60 * 60 * 1000)); // 기본 12주
        const dayNumbers = Array.from(selectedDays).map(cb => getCreativeDayNumber(cb.value));
        
        let sessionCount = 0;
        let currentDate = new Date(startDate);
        const maxDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
        
        for (let i = 0; i < maxDays; i++) {
            if (dayNumbers.includes(currentDate.getDay())) {
                sessionCount++;
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        totalSessions = Math.min(sessionCount, 20); // 최대 20차시
        if (totalSessionsInput) {
            totalSessionsInput.value = totalSessions;
        }
    }
    
    showNotification(`${totalSessions}차시 계획을 스마트 생성 중입니다...`, 'info');
    
    try {
        const prompt = generateCreativeSessionPlanPrompt(data, totalSessions);
        
        const response = await generateWithGemini(prompt);
        
        if (response) {
            // AI 응답 파싱 및 적용
            applyCreativeAISessionPlan(response, totalSessions);
            showNotification('차시별 계획이 성공적으로 생성되었습니다!', 'success');
        }
        
    } catch (error) {
        console.error('AI session generation error:', error);
        let errorMsg = '차시 계획 생성 중 오류가 발생했습니다.';
        
        if (error.message.includes('API request failed: 400')) {
            errorMsg = 'API 키가 올바르지 않거나 요청에 문제가 있습니다.';
        } else if (error.message.includes('API request failed: 429')) {
            errorMsg = 'API 사용량이 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
        }
        
        showNotification(errorMsg, 'error');
    }
}

// 창체동아리 차시 계획 프롬프트 생성
function generateCreativeSessionPlanPrompt(data, totalSessions) {
    const selectedDays = document.querySelectorAll('input[name="classDays"]:checked');
    const dayNames = Array.from(selectedDays).map(cb => cb.value).join(', ');
    
    return `다음 정보를 바탕으로 창체 동아리 ${totalSessions}차시 계획을 작성해주세요:

동아리 정보:
- 동아리명: ${data.clubName || '창체동아리'}
- 대상학년: ${data.grade || '전학년'}
- 참여학생수: ${data.students || '20명'}
- 수업요일: ${dayNames}
- 수업시간: ${data.time || '14:00~15:40'}
- 지도장소: ${data.location || '교실'}
- 수업기간: ${data.startDate} ~ ${data.endDate || '미정'}

다음 형식으로 각 차시별 계획을 작성해주세요:
1차시: 주제: [차시 주제] 내용: [구체적인 활동 내용]
2차시: 주제: [차시 주제] 내용: [구체적인 활동 내용]
...
${totalSessions}차시: 주제: [차시 주제] 내용: [구체적인 활동 내용]

한국어로 교육현장에 적합하게 작성해주세요.`;
}

// AI 생성 차시 계획 적용
function applyCreativeAISessionPlan(aiResponse, totalSessions) {
    // 기존 차시 계획 초기화
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    sessionContainer.innerHTML = '';
    
    // AI 응답에서 차시별 정보 추출
    const sessionPattern = /(\d+)차시:\s*주제:\s*(.+?)\s*내용:\s*(.+?)(?=\d+차시:|$)/gs;
    let match;
    let sessionData = [];
    
    while ((match = sessionPattern.exec(aiResponse)) !== null) {
        sessionData.push({
            session: parseInt(match[1]),
            topic: match[2].trim(),
            content: match[3].trim()
        });
    }
    
    // 차시별 계획 생성
    for (let i = 1; i <= totalSessions; i++) {
        const sessionDiv = document.createElement('div');
        sessionDiv.className = 'session-plan toss-card';
        
        // 해당 차시의 AI 생성 데이터 찾기
        const aiData = sessionData.find(data => data.session === i);
        
        sessionDiv.innerHTML = `
            <div class="flex justify-between items-center mb-6">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                        <span class="text-white text-sm font-bold">${i}</span>
                    </div>
                    <h4 class="text-lg font-bold" style="color: var(--toss-gray-900);">${i}차시 계획</h4>
                </div>
                <button type="button" onclick="removeSpecificCreativeSession(${i})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                    <i class="fas fa-times text-sm"></i>
                </button>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label class="toss-label">날짜</label>
                    <input type="date" name="sessionDate_${i}" class="toss-input" onchange="saveCreativeData()">
                </div>
                <div class="form-group">
                    <label class="toss-label">학습 주제</label>
                    <input type="text" name="topic_${i}" class="toss-input" placeholder="예: 기초 문법 학습" value="${aiData ? aiData.topic : ''}" onchange="saveCreativeData()">
                </div>
            </div>
            
            <div class="form-group">
                <label class="toss-label">세부 내용</label>
                <textarea name="sessionContent_${i}" class="toss-textarea" placeholder="구체적인 학습 활동과 내용을 입력하세요" style="min-height: 100px;" onchange="saveCreativeData()">${aiData ? aiData.content : ''}</textarea>
            </div>
        `;
        
        sessionContainer.appendChild(sessionDiv);
    }
    
    // 날짜 자동 계산
    calculateCreativeSessionDates();
}

// 요일 번호 변환 함수
function getCreativeDayNumber(dayName) {
    const dayMap = {
        '일': 0, '월': 1, '화': 2, '수': 3, '목': 4, '금': 5, '토': 6
    };
    return dayMap[dayName] !== undefined ? dayMap[dayName] : 1; // 기본값은 월요일
}

// 수업요일 체크박스 업데이트
function updateCreativeClassDays() {
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    const hiddenInput = document.getElementById('creative-days');
    
    if (checkboxes.length > 0) {
        const selectedDays = Array.from(checkboxes).map(cb => cb.value);
        hiddenInput.value = selectedDays.join(', ');
    } else {
        hiddenInput.value = '';
    }
    
    // 차시별 날짜 자동 계산 트리거
    calculateCreativeSessionDates();
}

// 총 차시 수 자동 계산
function calculateCreativeTotalSessions() {
    const startDateInput = document.getElementById('creativeStart');
    const endDateInput = document.getElementById('creativeEnd');
    const totalSessionsInput = document.getElementById('creativeSessions');
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    
    if (!startDateInput.value || !endDateInput.value || checkboxes.length === 0) return;
    
    const startDate = new Date(startDateInput.value);
    const endDate = new Date(endDateInput.value);
    const selectedDays = Array.from(checkboxes).map(cb => parseInt(getCreativeDayNumber(cb.value)));
    
    let sessionCount = 0;
    let currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
        const dayOfWeek = currentDate.getDay();
        if (selectedDays.includes(dayOfWeek)) {
            sessionCount++;
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    if (sessionCount > 0 && (!totalSessionsInput.value || totalSessionsInput.value == 0)) {
        totalSessionsInput.value = sessionCount;
        showNotification(`총 ${sessionCount}차시가 자동 계산되었습니다.`, 'info');
    }
}

// 차시 수 입력 시 세션 생성
function generateCreativeSessionsFromCount() {
    const totalSessionsInput = document.getElementById('creativeSessions');
    const sessionCount = parseInt(totalSessionsInput.value);
    
    if (sessionCount > 0 && sessionCount <= 50) {
        generateCreativeSessionTable(sessionCount);
        calculateCreativeSessionDates();
    }
}

// 차시별 세부 계획 생성
function generateCreativeSessionTable(totalSessions) {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    sessionContainer.innerHTML = '';
    
    for (let i = 1; i <= totalSessions; i++) {
        const sessionDiv = document.createElement('div');
        sessionDiv.className = 'session-plan toss-card';
        sessionDiv.innerHTML = `
            <div class="flex justify-between items-center mb-6">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                        <span class="text-white text-sm font-bold">${i}</span>
                    </div>
                    <h4 class="text-lg font-bold" style="color: var(--toss-gray-900);">${i}차시 계획</h4>
                </div>
                <button type="button" onclick="removeSpecificCreativeSession(${i})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                    <i class="fas fa-times text-sm"></i>
                </button>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label class="toss-label">날짜</label>
                    <input type="date" name="sessionDate_${i}" class="toss-input" onchange="saveCreativeData()">
                </div>
                <div class="form-group">
                    <label class="toss-label">학습 주제</label>
                    <input type="text" name="topic_${i}" class="toss-input" placeholder="예: 기초 문법 학습" onchange="saveCreativeData()">
                </div>
            </div>
            
            <div class="form-group">
                <label class="toss-label">세부 내용</label>
                <textarea name="sessionContent_${i}" class="toss-textarea" placeholder="구체적인 학습 활동과 내용을 입력하세요" style="min-height: 100px;" onchange="saveCreativeData()"></textarea>
            </div>
        `;
        
        sessionContainer.appendChild(sessionDiv);
    }
    
    // 첫 번째 차시부터 날짜 자동 설정
    calculateCreativeSessionDates();
}

// 차시별 데이터 저장
function saveSessionData() {
    const sessionContainer = document.getElementById('sessionPlanContainer');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan');
    const sessionData = {};
    
    sessions.forEach((session, index) => {
        const sessionNum = index + 1;
        const dateInput = session.querySelector('input[type="date"]');
        const topicInput = session.querySelector('input[type="text"]');
        const contentTextarea = session.querySelector('textarea');
        
        if (dateInput && topicInput && contentTextarea) {
            sessionData[sessionNum] = {
                date: dateInput.value || '',
                topic: topicInput.value || '',
                content: contentTextarea.value || ''
            };
        }
    });
    
    localStorage.setItem('creativeSessionData', JSON.stringify(sessionData));
}

// 차시별 데이터 로드
function loadSessionData() {
    try {
        const savedData = localStorage.getItem('creativeSessionData');
        if (savedData) {
            const sessionData = JSON.parse(savedData);
            
            // 기존 차시들을 모두 제거하고 저장된 데이터로 다시 생성
            const sessionContainer = document.getElementById('sessionPlanContainer');
            if (sessionContainer) {
                sessionContainer.innerHTML = '';
                
                Object.keys(sessionData).forEach(sessionNum => {
                    const data = sessionData[sessionNum];
                    generateCreativeSessionTable(1); // 새 차시 추가
                    
                    // 방금 추가된 차시에 데이터 적용
                    const lastSession = sessionContainer.lastElementChild;
                    if (lastSession) {
                        const dateInput = lastSession.querySelector('input[type="date"]');
                        const topicInput = lastSession.querySelector('input[type="text"]');
                        const contentTextarea = lastSession.querySelector('textarea');
                        
                        if (dateInput) dateInput.value = data.date || '';
                        if (topicInput) topicInput.value = data.topic || '';
                        if (contentTextarea) contentTextarea.value = data.content || '';
                    }
                });
                
                updateCreativeSessionNumbers();
            }
        }
    } catch (error) {
        console.error('차시별 데이터 로드 오류:', error);
    }
}

// 활동 목표 스마트 생성 모달 열기
function openGoalsSmartGenerate() {
    // 모달이 없으면 생성
    let modal = document.getElementById('goalsSmartModal');
    if (!modal) {
        createGoalsSmartModal();
        modal = document.getElementById('goalsSmartModal');
    }
    
    modal.classList.remove('hidden');
    document.getElementById('goalsPrompt').value = '';
    document.getElementById('goalsPrompt').focus();
}

// 활동 목표 스마트 생성 모달 닫기
function closeGoalsSmartModal() {
    const modal = document.getElementById('goalsSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 활동 목표 스마트 생성 모달 생성
function createGoalsSmartModal() {
    const modalHtml = `
        <div id="goalsSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">활동 목표 스마트 생성</h3>
                    <button onclick="closeGoalsSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            동아리 특성과 원하는 목표를 설명해주세요
                        </label>
                        <textarea 
                            id="goalsPrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="6" 
                            placeholder="예시:
- 동아리: 과학탐구반
- 목표 방향: 과학적 사고력과 실험 능력 향상
- 중점 사항: 협동심과 문제해결능력 기르기
- 기타: 과학 실험을 통한 창의적 사고 발달"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeGoalsSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateGoals()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateGoalsBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 세부 계획 스마트 생성 모달 열기
function openDetailPlanSmartGenerate() {
    // 모달이 없으면 생성
    let modal = document.getElementById('detailPlanSmartModal');
    if (!modal) {
        createDetailPlanSmartModal();
        modal = document.getElementById('detailPlanSmartModal');
    }
    
    modal.classList.remove('hidden');
    document.getElementById('detailPlanPrompt').value = '';
    document.getElementById('detailPlanPrompt').focus();
}

// 세부 계획 스마트 생성 모달 닫기
function closeDetailPlanSmartModal() {
    const modal = document.getElementById('detailPlanSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 세부 계획 스마트 생성 모달 생성
function createDetailPlanSmartModal() {
    const modalHtml = `
        <div id="detailPlanSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">차시별 세부 계획 스마트 생성</h3>
                    <button onclick="closeDetailPlanSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            동아리 활동의 세부 내용과 진행 방식을 설명해주세요
                        </label>
                        <textarea 
                            id="detailPlanPrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="8" 
                            placeholder="예시:
- 동아리: 과학탐구반
- 주요 활동: 물리, 화학 실험 중심
- 진행 방식: 이론 설명 → 실험 계획 → 실험 진행 → 결과 정리
- 특별 활동: 과학전시회 참가, 실험 보고서 작성
- 준비물: 실험 도구, 재료 등
- 기타 요구사항: 단계적 난이도 증가, 안전교육 포함"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeDetailPlanSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateDetailPlan()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateDetailPlanBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 활동 목표 생성
async function generateGoals() {
    const prompt = document.getElementById('goalsPrompt').value.trim();
    
    if (!prompt) {
        alert('동아리 특성과 목표를 입력해주세요.');
        return;
    }
    
    const generateBtn = document.getElementById('generateGoalsBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const fullPrompt = `다음 정보를 바탕으로 창체 동아리의 활동 목표를 작성해주세요:

${prompt}

활동 목표는 다음 기준으로 작성해주세요:
1. 구체적이고 측정 가능한 목표
2. 학습자 중심의 목표 설정
3. 3-5개의 핵심 목표
4. 교육적 가치가 있는 내용
5. 한국어로 교육현장에 적합하게 작성

예시 형식:
- 첫 번째 목표...
- 두 번째 목표...
- 세 번째 목표...`;

        const response = await callGeminiAPI(window.settings.geminiApiKey, fullPrompt);
        
        if (response) {
            const goalsTextarea = document.getElementById('creativeGoals');
            if (goalsTextarea) {
                goalsTextarea.value = response;
                goalsTextarea.dispatchEvent(new Event('input', { bubbles: true }));
                alert('활동 목표가 성공적으로 생성되었습니다!');
            } else {
                alert('목표 입력 영역을 찾을 수 없습니다.');
            }
            
            closeGoalsSmartModal();
        } else {
            alert('목표 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('목표 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 개별 차시 스마트 생성 모달 열기
function openSessionSmartGenerate(sessionNumber) {
    // 모달이 없으면 생성
    let modal = document.getElementById('sessionSmartModal');
    if (!modal) {
        createSessionSmartModal();
        modal = document.getElementById('sessionSmartModal');
    }
    
    // 현재 차시 번호 저장
    window.currentSessionNumber = sessionNumber;
    
    // 모달 제목 업데이트
    const modalTitle = modal.querySelector('h3');
    if (modalTitle) {
        modalTitle.textContent = `${sessionNumber}차시 활동 계획 스마트 생성`;
    }
    
    modal.classList.remove('hidden');
    document.getElementById('sessionPrompt').value = '';
    document.getElementById('sessionPrompt').focus();
}

// 개별 차시 스마트 생성 모달 닫기
function closeSessionSmartModal() {
    const modal = document.getElementById('sessionSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    window.currentSessionNumber = null;
}

// 개별 차시 스마트 생성 모달 생성
function createSessionSmartModal() {
    const modalHtml = `
        <div id="sessionSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">차시 활동 계획 스마트 생성</h3>
                    <button onclick="closeSessionSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            이 차시에서 진행하고 싶은 활동을 설명해주세요
                        </label>
                        <textarea 
                            id="sessionPrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="6" 
                            placeholder="예시:
- 과학 실험: 물의 상태 변화 실험
- 준비물: 비커, 알코올램프, 온도계
- 진행 방식: 관찰 → 실험 → 결과 기록
- 학습 목표: 물질의 상태 변화 이해
- 기타: 안전 주의사항 강조"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeSessionSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateSessionPlan()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateSessionBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 개별 차시 계획 생성
async function generateSessionPlan() {
    const prompt = document.getElementById('sessionPrompt').value.trim();
    
    if (!prompt) {
        alert('활동 내용을 입력해주세요.');
        return;
    }
    
    const sessionNumber = window.currentSessionNumber;
    if (!sessionNumber) {
        alert('차시 정보를 찾을 수 없습니다.');
        return;
    }
    
    const generateBtn = document.getElementById('generateSessionBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const fullPrompt = `다음 정보를 바탕으로 ${sessionNumber}차시 동아리 활동 계획을 작성해주세요:

${prompt}

다음 형식으로 작성해주세요:
[제목]: 간단명료한 차시 제목
[활동 내용]: 구체적인 활동 내용, 준비물, 진행 방식, 주의사항 등을 포함하여 상세히 작성

교육현장에 적합하고 실제 활용 가능한 내용으로 작성해주세요.`;

        const response = await generateWithGemini(fullPrompt);
        
        if (response) {
            // 응답을 제목과 내용으로 분리
            const lines = response.split('\n');
            let title = '';
            let content = '';
            let isContent = false;
            
            for (const line of lines) {
                const trimmed = line.trim();
                if (trimmed.startsWith('[제목]:')) {
                    title = trimmed.replace('[제목]:', '').trim();
                } else if (trimmed.startsWith('[활동 내용]:')) {
                    isContent = true;
                    const contentStart = trimmed.replace('[활동 내용]:', '').trim();
                    if (contentStart) content = contentStart;
                } else if (isContent && trimmed) {
                    content += (content ? '\n' : '') + trimmed;
                }
            }
            
            // 제목과 내용이 분리되지 않은 경우 전체를 내용으로 처리
            if (!title && !content) {
                content = response;
                title = `${sessionNumber}차시 활동`;
            }
            
            // 해당 차시 필드에 입력
            const titleElement = document.getElementById(`sessionTitle${sessionNumber}`);
            const contentElement = document.getElementById(`sessionContent${sessionNumber}`);
            
            if (titleElement && contentElement) {
                titleElement.value = title;
                contentElement.value = content;
                
                // 저장 트리거
                saveCreativeData();
                
                alert(`${sessionNumber}차시 활동 계획이 성공적으로 생성되었습니다!`);
            } else {
                alert('차시 입력 필드를 찾을 수 없습니다.');
            }
            
            closeSessionSmartModal();
        } else {
            alert('차시 계획 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('차시 계획 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 세부 계획 생성
async function generateDetailPlan() {
    const prompt = document.getElementById('detailPlanPrompt').value.trim();
    
    if (!prompt) {
        alert('동아리 활동 정보를 입력해주세요.');
        return;
    }
    
    const generateBtn = document.getElementById('generateDetailPlanBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const sessionCount = parseInt(document.getElementById('sessionCount').value) || 15;
        
        const fullPrompt = `다음 정보를 바탕으로 ${sessionCount}차시 동아리 활동 세부 계획을 작성해주세요:

${prompt}

각 차시별로 다음 형식으로 작성해주세요:
1차시: [제목]
[구체적인 활동 내용, 준비물, 진행 방식]

2차시: [제목]
[구체적인 활동 내용, 준비물, 진행 방식]

...이런 식으로 ${sessionCount}차시까지

조건:
- 단계적 난이도 증가
- 실습과 이론의 균형
- 학생 참여 중심 활동
- 안전 고려사항 포함
- 한국어로 교육현장에 적합하게 작성`;

        const response = await generateWithGemini(fullPrompt);
        
        if (response) {
            // 응답을 파싱하여 각 차시별로 분배
            parseAndFillSessionPlan(response, sessionCount);
            alert('차시별 세부 계획이 성공적으로 생성되었습니다!');
            closeDetailPlanSmartModal();
        } else {
            alert('세부 계획 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('세부 계획 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 생성된 계획을 차시별로 파싱하여 입력
function parseAndFillSessionPlan(response, sessionCount) {
    const lines = response.split('\n');
    let currentSession = 0;
    let currentTitle = '';
    let currentContent = '';
    
    for (const line of lines) {
        const trimmed = line.trim();
        
        // 차시 제목 패턴 찾기 (1차시:, 2차시: 등)
        const sessionMatch = trimmed.match(/^(\d+)차시:\s*(.+)/);
        if (sessionMatch) {
            // 이전 차시 데이터 저장
            if (currentSession > 0 && currentSession <= sessionCount) {
                const titleElement = document.getElementById(`sessionTitle${currentSession}`);
                const contentElement = document.getElementById(`sessionContent${currentSession}`);
                
                if (titleElement && contentElement) {
                    titleElement.value = currentTitle;
                    contentElement.value = currentContent.trim();
                }
            }
            
            // 새로운 차시 시작
            currentSession = parseInt(sessionMatch[1]);
            currentTitle = sessionMatch[2];
            currentContent = '';
        } else if (trimmed && currentSession > 0) {
            // 현재 차시의 내용 추가
            currentContent += (currentContent ? '\n' : '') + trimmed;
        }
    }
    
    // 마지막 차시 저장
    if (currentSession > 0 && currentSession <= sessionCount) {
        const titleElement = document.getElementById(`sessionTitle${currentSession}`);
        const contentElement = document.getElementById(`sessionContent${currentSession}`);
        
        if (titleElement && contentElement) {
            titleElement.value = currentTitle;
            contentElement.value = currentContent.trim();
        }
    }
    
    // 데이터 저장
    saveSessionData();
    saveCreativeData();
}

// 창체동아리 활동계획서 생성
async function generateCreativePlan() {
    const prompt = document.getElementById('creativePrompt').value.trim();
    
    if (!prompt) {
        alert('동아리 정보를 입력해주세요.');
        return;
    }
    
    const generateBtn = document.getElementById('generateCreativeBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const fullPrompt = `다음 정보를 바탕으로 창체 동아리 활동계획서를 작성해주세요:

${prompt}

다음 형식으로 15주차 계획을 작성해주세요:
- 각 차시별로 구체적인 활동 내용
- 준비물 및 재료
- 기대효과
- 평가 방법

한국어로 교육현장에 적합하게 작성해주세요.`;

        const response = await generateWithGemini(fullPrompt);
        
        if (response) {
            // 생성된 내용을 창체동아리 활동 목표 텍스트 영역에 적용
            const goalsTextarea = document.getElementById('creativeGoals');
            if (goalsTextarea) {
                goalsTextarea.value = response;
                
                // 변경 이벤트 발생시켜 자동저장 트리거
                goalsTextarea.dispatchEvent(new Event('input', { bubbles: true }));
                
                alert('창체 동아리 활동 목표가 성공적으로 생성되었습니다!');
            } else {
                alert('활동 목표 텍스트 영역을 찾을 수 없습니다.');
            }
            
            closeCreativeSmartModal();
        } else {
            alert('계획 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('계획 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 차시별 계획 스마트 생성 모달 열기
function openSessionPlanSmartGenerate() {
    // 모달이 없으면 생성
    let modal = document.getElementById('sessionPlanSmartModal');
    if (!modal) {
        createSessionPlanSmartModal();
        modal = document.getElementById('sessionPlanSmartModal');
    }
    
    modal.classList.remove('hidden');
    document.getElementById('sessionPlanPrompt').value = '';
    document.getElementById('sessionPlanPrompt').focus();
}

// 차시별 계획 스마트 생성 모달 닫기
function closeSessionPlanSmartModal() {
    const modal = document.getElementById('sessionPlanSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 차시별 계획 스마트 생성 모달 생성
function createSessionPlanSmartModal() {
    const modalHtml = `
        <div id="sessionPlanSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">차시별 활동 계획 스마트 생성</h3>
                    <button onclick="closeSessionPlanSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            동아리 정보 및 활동 계획 요구사항 입력
                        </label>
                        <textarea 
                            id="sessionPlanPrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="8" 
                            placeholder="예시: 
- 동아리명: 과학탐구반
- 대상학년: 1-2학년
- 활동 특성: 실험 중심의 탐구활동
- 총 차시: 15주
- 희망하는 활동 내용: 물리, 화학 실험을 통한 과학적 사고력 향상
- 각 차시별로 구체적인 실험 내용과 학습 목표를 제시해주세요"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeSessionPlanSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateSessionPlanContent()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateSessionPlanBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 차시별 계획 내용 생성
async function generateSessionPlanContent() {
    const prompt = document.getElementById('sessionPlanPrompt').value.trim();
    const sessionCount = parseInt(document.getElementById('sessionCount').value) || 15;
    
    if (!prompt) {
        alert('동아리 정보를 입력해주세요.');
        return;
    }
    
    const generateBtn = document.getElementById('generateSessionPlanBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const fullPrompt = `다음 정보를 바탕으로 ${sessionCount}주차 차시별 활동 계획을 작성해주세요:

${prompt}

다음 형식으로 각 차시별 계획을 작성해주세요:
1차시: [차시 제목]
[구체적인 활동 내용]

2차시: [차시 제목]
[구체적인 활동 내용]

...

${sessionCount}차시: [차시 제목]
[구체적인 활동 내용]

한국어로 교육현장에 적합하게 작성해주세요.`;

        const response = await generateWithGemini(fullPrompt);
        
        if (response) {
            // 생성된 내용을 차시별 계획에 적용
            applySessionPlanContent(response, sessionCount);
            
            alert('차시별 활동 계획이 성공적으로 생성되었습니다!');
            closeSessionPlanSmartModal();
        } else {
            alert('계획 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('차시별 계획 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 생성된 차시별 계획 내용을 폼에 적용
function applySessionPlanContent(content, sessionCount) {
    const lines = content.split('\n');
    let currentSession = 0;
    let currentTitle = '';
    let currentContent = '';
    
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        
        // 차시 패턴 매칭 (예: "1차시:", "2차시:" 등)
        const sessionMatch = trimmed.match(/^(\d+)차시:\s*(.+)$/);
        
        if (sessionMatch) {
            // 이전 차시 저장
            if (currentSession > 0 && currentSession <= sessionCount) {
                const titleElement = document.getElementById(`sessionTitle${currentSession}`);
                const contentElement = document.getElementById(`sessionContent${currentSession}`);
                
                if (titleElement && contentElement) {
                    titleElement.value = currentTitle;
                    contentElement.value = currentContent.trim();
                }
            }
            
            // 새로운 차시 시작
            currentSession = parseInt(sessionMatch[1]);
            currentTitle = sessionMatch[2];
            currentContent = '';
        } else if (trimmed && currentSession > 0) {
            // 현재 차시의 내용 추가
            currentContent += (currentContent ? '\n' : '') + trimmed;
        }
    }
    
    // 마지막 차시 저장
    if (currentSession > 0 && currentSession <= sessionCount) {
        const titleElement = document.getElementById(`sessionTitle${currentSession}`);
        const contentElement = document.getElementById(`sessionContent${currentSession}`);
        
        if (titleElement && contentElement) {
            titleElement.value = currentTitle;
            contentElement.value = currentContent.trim();
        }
    }
    
    // 데이터 저장
    saveSessionData();
    saveCreativeData();
}

// 개별 차시 스마트 생성 모달 열기
function openSessionSmartGenerate(sessionNumber) {
    // 모달이 없으면 생성
    let modal = document.getElementById('sessionSmartModal');
    if (!modal) {
        createSessionSmartModal();
        modal = document.getElementById('sessionSmartModal');
    }
    
    // 현재 차시 번호 저장
    modal.setAttribute('data-session', sessionNumber);
    
    modal.classList.remove('hidden');
    document.getElementById('sessionPrompt').value = '';
    document.getElementById('sessionPrompt').focus();
}

// 개별 차시 스마트 생성 모달 닫기
function closeSessionSmartModal() {
    const modal = document.getElementById('sessionSmartModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 개별 차시 스마트 생성 모달 생성
function createSessionSmartModal() {
    const modalHtml = `
        <div id="sessionSmartModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-900">차시별 활동 내용 스마트 생성</h3>
                    <button onclick="closeSessionSmartModal()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            해당 차시의 활동 내용 요구사항 입력
                        </label>
                        <textarea 
                            id="sessionPrompt" 
                            class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-toss-blue focus:border-transparent resize-none" 
                            rows="6" 
                            placeholder="예시: 
- 동아리명: 과학탐구반
- 대상학년: 1-2학년
- 차시 주제: 물의 상태 변화 실험
- 학습 목표: 물의 증발과 응결 현상 이해
- 실험 재료: 비커, 알코올 램프, 온도계
- 활동 형태: 실험 중심의 탐구활동"
                        ></textarea>
                    </div>
                    
                    <div class="flex justify-end space-x-2">
                        <button 
                            onclick="closeSessionSmartModal()" 
                            class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </button>
                        <button 
                            onclick="generateSessionContent()" 
                            class="px-4 py-2 bg-toss-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            id="generateSessionBtn"
                        >
                            <i class="fas fa-magic mr-2"></i>생성하기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// 개별 차시 내용 생성
async function generateSessionContent() {
    const prompt = document.getElementById('sessionPrompt').value.trim();
    const modal = document.getElementById('sessionSmartModal');
    const sessionNumber = parseInt(modal.getAttribute('data-session'));
    
    if (!prompt) {
        alert('활동 내용 요구사항을 입력해주세요.');
        return;
    }
    
    const generateBtn = document.getElementById('generateSessionBtn');
    const originalText = generateBtn.innerHTML;
    
    try {
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>생성 중...';
        
        const fullPrompt = `다음 정보를 바탕으로 ${sessionNumber}차시 활동 내용을 작성해주세요:

${prompt}

다음 형식으로 작성해주세요:
제목: [차시 제목]
내용: [구체적인 활동 내용 - 단계별로 상세히 작성]

한국어로 교육현장에 적합하게 작성해주세요.`;

        const response = await generateWithGemini(fullPrompt);
        
        if (response) {
            // 생성된 내용을 해당 차시에 적용
            applySessionContent(response, sessionNumber);
            
            alert(`${sessionNumber}차시 활동 내용이 성공적으로 생성되었습니다!`);
            closeSessionSmartModal();
        } else {
            alert('내용 생성에 실패했습니다. 다시 시도해주세요.');
        }
        
    } catch (error) {
        console.error('차시 내용 생성 오류:', error);
        alert('오류가 발생했습니다: ' + error.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
    }
}

// 생성된 개별 차시 내용을 폼에 적용
function applySessionContent(content, sessionNumber) {
    const lines = content.split('\n');
    let title = '';
    let contentText = '';
    
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        
        if (trimmed.startsWith('제목:')) {
            title = trimmed.replace('제목:', '').trim();
        } else if (trimmed.startsWith('내용:')) {
            contentText = trimmed.replace('내용:', '').trim();
        } else if (title && contentText) {
            // 제목과 내용이 모두 있으면 추가 내용은 contentText에 추가
            contentText += '\n' + trimmed;
        }
    }
    
    // 해당 차시의 입력 필드에 적용
    const titleElement = document.getElementById(`sessionTitle${sessionNumber}`);
    const contentElement = document.getElementById(`sessionContent${sessionNumber}`);
    
    if (titleElement && contentElement) {
        if (title) titleElement.value = title;
        if (contentText) contentElement.value = contentText;
        
        // 데이터 저장
        saveCreativeData();
    }
}

// 창체동아리 구글 시트 업로드
function uploadCreativeToGoogleSheets() {
    showNotification('창체동아리 구글 시트 업로드 기능을 준비 중입니다.', 'info');
}

// 창체동아리 구글 시트 링크 변경
function changeCreativeGoogleSheetsUrl() {
    showNotification('창체동아리 구글 시트 링크 변경 기능을 준비 중입니다.', 'info');
}

// 창체동아리 입력 초기화
function clearCreativeSavedData() {
    if (confirm('모든 입력 내용을 초기화하시겠습니까?')) {
        localStorage.removeItem('creativeData');
        localStorage.removeItem('creativeSessionData');
        showNotification('입력 내용이 초기화되었습니다.', 'success');
        loadCreativeForm();
    }
}

// 창체동아리 미리보기 생성
function generateCreativePreview() {
    const preview = generateCreativePreview();
    const clubName = document.getElementById('creativeClubName').value || '동아리';
    const year = document.getElementById('creativeYear').value || new Date().getFullYear();
    
    try {
        const element = document.getElementById('documentPreview');
        element.style.display = 'block';
        
        html2canvas(element).then(canvas => {
            const imgData = canvas.getImageData(0, 0, canvas.width, canvas.height);
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            
            let position = 0;
            
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
            
            pdf.save(`${year}년도_${clubName}_창체동아리활동계획서.pdf`);
            element.style.display = 'none';
            showNotification('창체동아리 활동계획서가 PDF로 생성되었습니다.', 'success');
        });
        
    } catch (error) {
        console.error('PDF 생성 오류:', error);
        showNotification('PDF 생성 중 오류가 발생했습니다.', 'error');
    }
}

// 전역 함수로 내보내기
window.selectCreativeDocument = selectCreativeDocument;
window.loadCreativeForm = loadCreativeForm;
window.openCreativeSmartGenerate = openCreativeSmartGenerate;
window.exportCreativePDF = exportCreativePDF;
window.printCreativeDocument = printCreativeDocument;
window.generateCreativePlan = generateCreativePlan;
window.openGoalsSmartGenerate = openGoalsSmartGenerate;
window.addCreativeSession = addCreativeSession;
window.removeCreativeSession = removeCreativeSession;
window.removeSpecificCreativeSession = removeSpecificCreativeSession;
window.updateCreativeSessionNumbers = updateCreativeSessionNumbers;
window.calculateCreativeSessionDates = calculateCreativeSessionDates;
window.updateCreativeClassDays = updateCreativeClassDays;
window.calculateCreativeTotalSessions = calculateCreativeTotalSessions;
window.generateCreativeSessionsFromCount = generateCreativeSessionsFromCount;
window.generateCreativeSessionTable = generateCreativeSessionTable;
window.autoGenerateCreativeSessions = autoGenerateCreativeSessions;
window.uploadCreativeToGoogleSheets = uploadCreativeToGoogleSheets;
window.changeCreativeGoogleSheetsUrl = changeCreativeGoogleSheetsUrl;
window.clearCreativeSavedData = clearCreativeSavedData;
window.generateCreativePreview = generateCreativePreview;
window.saveCreativeData = saveCreativeData;
window.loadCreativeData = loadCreativeData;