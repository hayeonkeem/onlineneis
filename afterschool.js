// 방과후학교 문서 관련 기능 모음

// 방과후학교 관련 유틸리티 함수들

// 차시별 세부 계획 생성
function generateSessionTable(totalSessions) {
    const sessionContainer = document.getElementById('sessionPlans');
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
                <button type="button" onclick="removeSpecificSession(${i})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                    <i class="fas fa-times text-sm"></i>
                </button>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label class="toss-label">날짜</label>
                    <input type="date" name="sessionDate_${i}" class="toss-input" onchange="calculateSessionDates()">
                </div>
                <div class="form-group">
                    <label class="toss-label">학습 주제</label>
                    <input type="text" name="topic_${i}" class="toss-input" placeholder="예: 기초 문법 학습">
                </div>
            </div>
            
            <div class="form-group">
                <label class="toss-label">세부 내용</label>
                <textarea name="sessionContent_${i}" class="toss-textarea" placeholder="구체적인 학습 활동과 내용을 입력하세요" style="min-height: 100px;"></textarea>
            </div>
        `;
        
        sessionContainer.appendChild(sessionDiv);
    }
    
    // 첫 번째 차시부터 날짜 자동 설정
    calculateSessionDates();
}

// 차시 추가
function addSession() {
    const sessionContainer = document.getElementById('sessionPlans');
    if (!sessionContainer) return;
    
    const currentSessions = sessionContainer.querySelectorAll('.session-plan').length;
    const nextSessionNum = currentSessions + 1;
    
    const sessionDiv = document.createElement('div');
    sessionDiv.className = 'session-plan toss-card';
    sessionDiv.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                    <span class="text-white text-sm font-bold">${nextSessionNum}</span>
                </div>
                <h4 class="text-lg font-bold" style="color: var(--toss-gray-900);">${nextSessionNum}차시 계획</h4>
            </div>
            <button type="button" onclick="removeSpecificSession(${nextSessionNum})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                <i class="fas fa-times text-sm"></i>
            </button>
        </div>
        
        <div class="form-row">
            <div class="form-group">
                <label class="toss-label">날짜</label>
                <input type="date" name="sessionDate_${nextSessionNum}" class="toss-input" onchange="calculateSessionDates()">
            </div>
            <div class="form-group">
                <label class="toss-label">학습 주제</label>
                <input type="text" name="topic_${nextSessionNum}" class="toss-input" placeholder="예: 기초 문법 학습">
            </div>
        </div>
        
        <div class="form-group">
            <label class="toss-label">세부 내용</label>
            <textarea name="sessionContent_${nextSessionNum}" class="toss-textarea" placeholder="구체적인 학습 활동과 내용을 입력하세요" style="min-height: 100px;"></textarea>
        </div>
    `;
    
    sessionContainer.appendChild(sessionDiv);
    calculateSessionDates();
}

// 마지막 차시 제거
function removeSession() {
    const sessionContainer = document.getElementById('sessionPlans');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan');
    if (sessions.length > 0) {
        sessions[sessions.length - 1].remove();
        updateSessionNumbers();
    }
}

// 특정 차시 제거
function removeSpecificSession(sessionNum) {
    const sessionContainer = document.getElementById('sessionPlans');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan');
    if (sessions.length > sessionNum - 1) {
        sessions[sessionNum - 1].remove();
        updateSessionNumbers();
        calculateSessionDates();
    }
}

// 차시 번호 재정렬
function updateSessionNumbers() {
    const sessionContainer = document.getElementById('sessionPlans');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.session-plan');
    sessions.forEach((session, index) => {
        const sessionNum = index + 1;
        
        // 제목 업데이트
        const title = session.querySelector('h4');
        const numberBadge = session.querySelector('.w-8.h-8 span');
        if (title) {
            title.textContent = `${sessionNum}차시 계획`;
        }
        if (numberBadge) {
            numberBadge.textContent = sessionNum;
        }
        
        // input name 속성 업데이트
        const dateInput = session.querySelector('input[type="date"]');
        const topicInput = session.querySelector('input[type="text"]');
        const contentTextarea = session.querySelector('textarea');
        
        if (dateInput) dateInput.name = `sessionDate_${sessionNum}`;
        if (topicInput) topicInput.name = `topic_${sessionNum}`;
        if (contentTextarea) contentTextarea.name = `sessionContent_${sessionNum}`;
        
        // 삭제 버튼 onclick 속성 업데이트
        const deleteBtn = session.querySelector('button[onclick^="removeSpecificSession"]');
        if (deleteBtn) {
            deleteBtn.setAttribute('onclick', `removeSpecificSession(${sessionNum})`);
        }
    });
}

// 차시별 날짜 자동 계산 (개선된 버전)
function calculateSessionDates() {
    const startDateInput = document.getElementById('afterschool-start');
    const endDateInput = document.getElementById('afterschool-end');
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    
    if (!startDateInput.value || checkboxes.length === 0) return;
    
    const startDate = new Date(startDateInput.value);
    const endDate = endDateInput.value ? new Date(endDateInput.value) : null;
    const selectedDays = Array.from(checkboxes).map(cb => getDayNumber(cb.value));
    
    const sessionContainer = document.getElementById('sessionPlans');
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

// 기존 함수와의 호환성을 위한 wrapper
function updateSessionDates() {
    calculateSessionDates();
}

// 템플릿 관련 기능은 제거됨 (직접 입력 방식으로 변경)

// 수업요일 체크박스 업데이트
function updateClassDays() {
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    const hiddenInput = document.getElementById('afterschool-days');
    
    if (checkboxes.length > 0) {
        const selectedDays = Array.from(checkboxes).map(cb => cb.value);
        hiddenInput.value = selectedDays.join(', ');
    } else {
        hiddenInput.value = '';
    }
    
    // 차시별 날짜 자동 계산 트리거
    calculateSessionDates();
}

// 총 차시 수 자동 계산
function calculateTotalSessions() {
    const startDateInput = document.getElementById('afterschool-start');
    const endDateInput = document.getElementById('afterschool-end');
    const totalSessionsInput = document.getElementById('afterschool-sessions');
    const checkboxes = document.querySelectorAll('input[name="classDays"]:checked');
    
    if (!startDateInput.value || !endDateInput.value || checkboxes.length === 0) return;
    
    const startDate = new Date(startDateInput.value);
    const endDate = new Date(endDateInput.value);
    const selectedDays = Array.from(checkboxes).map(cb => parseInt(getDayNumber(cb.value)));
    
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
function generateSessionsFromCount() {
    const totalSessionsInput = document.getElementById('afterschool-sessions');
    const sessionCount = parseInt(totalSessionsInput.value);
    
    if (sessionCount > 0 && sessionCount <= 50) {
        generateSessionTable(sessionCount);
        calculateSessionDates();
    }
}

// 요일을 숫자로 변환 (일=0, 월=1, ..., 토=6)
function getDayNumber(dayText) {
    const dayMap = { '일': 0, '월': 1, '화': 2, '수': 3, '목': 4, '금': 5, '토': 6 };
    return dayMap[dayText] || 1;
}

// AI를 사용한 차시별 계획 자동 생성
async function autoGenerateSessions() {
    const form = document.querySelector('#documentForm form');
    if (!form) {
        showNotification('폼을 찾을 수 없습니다.', 'error');
        return;
    }
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 필수 정보 확인
    const selectedDays = document.querySelectorAll('input[name="classDays"]:checked');
    if (!data.programName || !data.startDate || selectedDays.length === 0) {
        showNotification('프로그램명, 수업 시작일, 수업요일을 먼저 입력해주세요.', 'warning');
        return;
    }
    
    const apiKey = window.settings.geminiApiKey;
    if (!apiKey) {
        showNotification('Gemini API Key가 설정되지 않았습니다. 설정에서 API Key를 입력해주세요.', 'warning');
        openSettings();
        return;
    }
    
    // 총 차시 수 확인 (직접 입력된 값 우선 사용)
    const totalSessionsInput = document.getElementById('afterschool-sessions');
    let totalSessions = totalSessionsInput ? parseInt(totalSessionsInput.value) : 0;
    
    // 총 차시가 입력되지 않은 경우 자동 계산
    if (!totalSessions || totalSessions <= 0) {
        const startDate = new Date(data.startDate);
        const endDate = data.endDate ? new Date(data.endDate) : new Date(startDate.getTime() + (12 * 7 * 24 * 60 * 60 * 1000)); // 기본 12주
        const dayNumbers = Array.from(selectedDays).map(cb => getDayNumber(cb.value));
        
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
    
    // AI 버튼 상태 변경
    const aiButton = event?.target || document.querySelector('.ai-generate-btn');
    if (aiButton && aiButton.textContent.includes('AI로 차시 생성')) {
        setAIButtonLoading(aiButton, true);
    }
    
    // 진행률 표시기 추가
    const progressDiv = document.createElement('div');
    progressDiv.className = 'progress-indicator';
    progressDiv.innerHTML = `
        <div class="spinner"></div>
        <span>${totalSessions}차시 계획을 스마트하게 생성 중입니다...</span>
    `;
    const sessionPlans = document.getElementById('sessionPlans');
    if (sessionPlans) {
        sessionPlans.parentNode.insertBefore(progressDiv, sessionPlans);
    }
    
    showNotification(`${totalSessions}차시 계획을 스마트 생성 중입니다...`, 'info');
    
    try {
        const prompt = generateSessionPlanPrompt(data, totalSessions);
        
        const response = await callGeminiAPI(apiKey, prompt);
        
        if (response) {
            // AI 응답 파싱 및 적용
            applyAISessionPlan(response, totalSessions);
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
    } finally {
        // 진행률 표시기 제거
        const progressDiv = document.querySelector('.progress-indicator');
        if (progressDiv) {
            progressDiv.remove();
        }
        
        // 스마트 버튼 상태 복원
        const smartButton = event?.target || document.querySelector('.smart-btn');
        if (smartButton && window.setAIButtonLoading) {
            setAIButtonLoading(smartButton, false);
        }
    }
}

// AI 생성 차시 계획 적용
function applyAISessionPlan(aiResponse, totalSessions) {
    // 기존 차시 계획 초기화
    const sessionContainer = document.getElementById('sessionPlans');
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
    
    // 차시별 DOM 생성
    for (let i = 1; i <= totalSessions; i++) {
        const sessionDiv = document.createElement('div');
        sessionDiv.className = 'session-plan toss-card p-6';
        
        const aiData = sessionData.find(s => s.session === i);
        const topic = aiData ? aiData.topic : `${i}차시 주제`;
        const content = aiData ? aiData.content : `${i}차시 세부 내용`;
        
        sessionDiv.innerHTML = `
            <div class="flex justify-between items-center mb-3">
                <h4 class="text-lg font-bold" style="color: var(--toss-gray-900);">${i}차시</h4>
                <button type="button" onclick="removeSpecificSession(${i})" class="text-red-500 hover:text-red-700" title="이 차시 삭제">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="grid md:grid-cols-2 gap-4 mb-3">
                <div>
                    <label class="toss-label">날짜</label>
                    <input type="date" name="sessionDate_${i}" class="toss-input" onchange="calculateSessionDates()">
                </div>
                <div>
                    <label class="toss-label">학습 주제</label>
                    <input type="text" name="topic_${i}" class="toss-input" value="${topic}">
                </div>
            </div>
            
            <div>
                <label class="toss-label">세부 내용</label>
                <textarea name="sessionContent_${i}" class="toss-textarea" style="min-height: 80px;">${content}</textarea>
            </div>
        `;
        
        sessionContainer.appendChild(sessionDiv);
    }
    
    // 날짜 자동 설정
    calculateSessionDates();
}

// 출석부 기능
function generateAttendanceSheet() {
    const form = document.querySelector('#documentForm form');
    if (!form) return;
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 학생 수 입력 받기
    const studentCount = prompt('학생 수를 입력하세요:', '20');
    if (!studentCount || isNaN(studentCount)) return;
    
    const count = parseInt(studentCount);
    const sessionContainer = document.getElementById('sessionPlans');
    const sessionCount = sessionContainer ? sessionContainer.querySelectorAll('.session-plan').length : 8;
    
    // 출석부 HTML 생성
    let attendanceHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="font-size: 20px; font-weight: bold;">${data.programName || '[프로그램명]'} 출석부</h2>
            <p>지도교사: ${data.instructor || '[교사명]'} | 대상: ${data.targetGrade || '[대상학년]'}</p>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
            <thead>
                <tr>
                    <th style="border: 1px solid #000; padding: 8px; background-color: #f0f0f0; width: 40px;">번호</th>
                    <th style="border: 1px solid #000; padding: 8px; background-color: #f0f0f0; width: 80px;">이름</th>
    `;
    
    // 차시별 헤더 생성
    for (let i = 1; i <= sessionCount; i++) {
        attendanceHTML += `<th style="border: 1px solid #000; padding: 4px; background-color: #f0f0f0; width: 30px;">${i}</th>`;
    }
    
    attendanceHTML += `
                    <th style="border: 1px solid #000; padding: 8px; background-color: #f0f0f0; width: 60px;">출석률</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    // 학생별 출석 체크박스 생성
    for (let i = 1; i <= count; i++) {
        attendanceHTML += `
            <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">${i}</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
        `;
        
        for (let j = 1; j <= sessionCount; j++) {
            attendanceHTML += `<td style="border: 1px solid #000; padding: 4px; text-align: center;">□</td>`;
        }
        
        attendanceHTML += `
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">%</td>
            </tr>
        `;
    }
    
    attendanceHTML += `
            </tbody>
        </table>
        
        <div style="margin-top: 20px;">
            <p><strong>출석 체크:</strong> ○ (출석), × (결석), △ (지각/조퇴)</p>
            <p><strong>출석률 계산:</strong> (출석 횟수 ÷ 총 수업 횟수) × 100</p>
        </div>
    `;
    
    // 새 창에서 출석부 표시
    const attendanceWindow = window.open('', '_blank', 'width=1000,height=700,scrollbars=yes');
    attendanceWindow.document.write(`
        <html>
            <head>
                <title>${data.programName} 출석부</title>
                <style>
                    body { font-family: 'Pretendard', sans-serif; margin: 20px; }
                    @media print {
                        body { margin: 10mm; }
                    }
                </style>
            </head>
            <body>
                ${attendanceHTML}
                <div style="text-align: center; margin-top: 30px; page-break-inside: avoid;">
                    <button onclick="window.print()" style="background: #2B68F6; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">인쇄</button>
                    <button onclick="window.close()" style="background: #6C757D; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; margin-left: 10px;">닫기</button>
                </div>
            </body>
        </html>
    `);
    attendanceWindow.document.close();
}

// 예산 계산 기능
function calculateBudget() {
    const form = document.querySelector('#documentForm form');
    if (!form) return;
    
    // 예산 입력 모달 생성
    const budgetModal = document.createElement('div');
    budgetModal.className = 'settings-overlay';
    budgetModal.style.display = 'flex';
    budgetModal.innerHTML = `
        <div class="settings-modal">
            <h3 class="text-xl font-bold mb-4">방과후학교 예산 계산</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="toss-label">강사료 (시간당)</label>
                    <input type="number" id="hourlyRate" class="toss-input" value="25000" min="0">
                    <small class="text-gray-500">원</small>
                </div>
                
                <div>
                    <label class="toss-label">수업 시간 (1차시당)</label>
                    <input type="number" id="hoursPerSession" class="toss-input" value="2" min="0" step="0.5">
                    <small class="text-gray-500">시간</small>
                </div>
                
                <div>
                    <label class="toss-label">총 차시 수</label>
                    <input type="number" id="totalSessions" class="toss-input" value="8" min="1" readonly>
                </div>
                
                <div>
                    <label class="toss-label">재료비 (총액)</label>
                    <input type="number" id="materialCost" class="toss-input" value="100000" min="0">
                    <small class="text-gray-500">원</small>
                </div>
                
                <div class="bg-gray-100 p-4 rounded">
                    <h4 class="font-bold mb-2">예산 계산 결과</h4>
                    <div id="budgetResult">
                        <!-- 계산 결과가 여기에 표시됩니다 -->
                    </div>
                </div>
            </div>
            
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" onclick="this.closest('.settings-overlay').remove()" class="krds-button-secondary">닫기</button>
                <button type="button" onclick="calculateBudgetResult()" class="krds-button-primary">계산하기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(budgetModal);
    
    // 총 차시 수 자동 계산
    const sessionContainer = document.getElementById('sessionPlans');
    const sessionCount = sessionContainer ? sessionContainer.querySelectorAll('.session-plan').length : 8;
    document.getElementById('totalSessions').value = sessionCount;
    
    // 실시간 계산
    const inputs = budgetModal.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', calculateBudgetResult);
    });
    
    calculateBudgetResult(); // 초기 계산
}

// 예산 계산 실행
function calculateBudgetResult() {
    const hourlyRate = parseInt(document.getElementById('hourlyRate')?.value) || 0;
    const hoursPerSession = parseFloat(document.getElementById('hoursPerSession')?.value) || 0;
    const totalSessions = parseInt(document.getElementById('totalSessions')?.value) || 0;
    const materialCost = parseInt(document.getElementById('materialCost')?.value) || 0;
    
    const instructorFee = hourlyRate * hoursPerSession * totalSessions;
    const totalBudget = instructorFee + materialCost;
    
    const resultDiv = document.getElementById('budgetResult');
    if (resultDiv) {
        resultDiv.innerHTML = `
            <div class="space-y-2">
                <div class="flex justify-between">
                    <span>강사료:</span>
                    <span>${instructorFee.toLocaleString()}원</span>
                </div>
                <div class="flex justify-between">
                    <span>재료비:</span>
                    <span>${materialCost.toLocaleString()}원</span>
                </div>
                <div class="flex justify-between font-bold text-lg border-t pt-2">
                    <span>총 예산:</span>
                    <span>${totalBudget.toLocaleString()}원</span>
                </div>
            </div>
        `;
    }
}

// 퓨샷 러닝 기반 차시별 계획 프롬프트 (실제 교육현장 패턴 학습)
function generateSessionPlanPrompt(data, totalSessions) {
    return `
당신은 경험이 풍부한 교육전문가입니다. 실제 교육현장의 차시별 수업 계획을 작성해주세요.

## 실제 방과후학교 차시별 수업 패턴:

**수학/과학 계열 차시 패턴:**
1차시: 기본 개념 이해 → 2차시: 기초 문제 풀이 → 3차시: 응용 문제 연습 → 4차시: 실전 문제 해결

**어학 계열 차시 패턴:**  
1차시: 기초 어휘 학습 → 2차시: 문법 규칙 이해 → 3차시: 회화 연습 → 4차시: 실생활 표현 적용

**예술/창작 계열 차시 패턴:**
1차시: 기법 소개 및 기초 → 2차시: 단계별 실습 → 3차시: 창작 활동 → 4차시: 작품 완성 및 발표

## 프로그램 정보:
- 프로그램명: ${data.programName}
- 대상학년: ${data.targetGrade}
- 수업요일: ${data.classDay}
- 수업시간: ${data.classTime}
- 수업기간: ${data.startDate} ~ ${data.endDate}
- 지도장소: ${data.location}
- 총 차시: ${totalSessions}차시

## 작성 지침:

위 패턴을 참고하여 **${totalSessions}차시** 계획을 작성하되:

1. **체계적 진행**: 기초 → 심화 → 응용 → 실전 순서
2. **실용적 내용**: 실제 수업에서 바로 사용 가능한 구체적 활동
3. **연계성**: 각 차시가 자연스럽게 연결되도록 구성
4. **학습 부담**: 대상 학년 수준에 맞는 적절한 난이도

## 출력 형식:

각 차시를 다음과 같이 작성해주세요:

1차시:
주제: [간결하고 구체적인 주제명]
내용: [핵심 활동과 학습 포인트를 2-3줄로 간단명료하게 서술]

2차시:
주제: [이전 차시와 연계된 발전적 주제]
내용: [구체적인 활동 방법과 목표를 2-3줄로 서술]

...

${totalSessions}차시:
주제: [종합 정리 또는 최종 성과 확인]
내용: [프로그램 마무리에 적합한 활동 2-3줄로 서술]

**중요**: 각 차시의 내용은 교사가 바로 수업에 활용할 수 있을 만큼 구체적이고 실용적으로 작성해주세요.
이론적인 설명보다는 실제 할 수 있는 활동과 방법에 집중해주세요.
`;
}



// 전역 함수로 등록 (템플릿 함수 제거됨)
window.generateSessionTable = generateSessionTable;
window.addSession = addSession;
window.removeSession = removeSession;
window.removeSpecificSession = removeSpecificSession;
window.updateSessionDates = updateSessionDates;
window.autoGenerateSessions = autoGenerateSessions;
window.generateAttendanceSheet = generateAttendanceSheet;
window.calculateBudget = calculateBudget;
window.calculateBudgetResult = calculateBudgetResult;
window.generateSessionPlanPrompt = generateSessionPlanPrompt;
window.updateClassDays = updateClassDays;
window.calculateTotalSessions = calculateTotalSessions;
window.generateSessionsFromCount = generateSessionsFromCount;
window.calculateSessionDates = calculateSessionDates;
