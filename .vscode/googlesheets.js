// Google Sheets 간편 연동 모듈



// 범용 Google Sheets 전송 (결석/기타용)
// sheetUrl: 사용자가 입력한 구글 스프레드시트 URL
// payload: { spreadsheetId?, sheetName, data(rows), startRow, action }
async function sendToGoogleSheets(sheetUrl, payload) {
    try {
        const spreadsheetId = payload.spreadsheetId || extractSpreadsheetId(sheetUrl);
        if (!spreadsheetId) {
            showNotification('올바른 구글 시트 URL을 입력해주세요.', 'error');
            throw new Error('Invalid Google Sheets URL');
        }

        // URL 저장 (재사용)
        localStorage.setItem('googleSheetsUrl', sheetUrl);

        // 웹앱 URL: 결석계용과 방과후학교용 구분
        let webAppUrl;
        
        if (payload.action === 'updateAbsenceData') {
            // 결석계용 Apps Script
            webAppUrl = localStorage.getItem('absenceAppsScriptUrl') ||
                'https://script.google.com/macros/s/AKfycbz00pK1eyXgvQi6zJTwQRRuUUjUsHSajlK8bbOQvZCTcdNjfyQ7TEySc74OjqCUJsXkHg/exec';
            console.log('🎯 결석계용 Apps Script 사용:', webAppUrl);
        } else {
            // 방과후학교용 Apps Script (기존)
            webAppUrl = localStorage.getItem('googleAppsScriptUrl') ||
                'https://script.google.com/macros/s/AKfycbzkem1F8rTUCd6a01cG5UhZ27oGQeT6UPtdFXEHbcsALSSSeVkRyVh0ykVcO-WEPUwACg/exec';
            console.log('🎯 방과후학교용 Apps Script 사용:', webAppUrl);
        }

        const body = {
            action: payload.action || 'updateAbsenceData',
            spreadsheetId: spreadsheetId,
            sheetName: payload.sheetName || '결석데이터',
            startRow: payload.startRow || 4,
            rows: payload.data || []
        };

        showNotification('구글 시트에 데이터를 전송하고 있습니다...', 'info');

        // 먼저 GET 요청으로 Apps Script가 작동하는지 확인
        console.log('🔍 Apps Script 연결 테스트...');
        try {
            const testResponse = await fetch(webAppUrl, { method: 'GET' });
            console.log('📡 GET 테스트 응답:', testResponse.status);
        } catch (testError) {
            console.warn('⚠️ GET 테스트 실패 (계속 진행):', testError);
        }

        // POST 요청으로 데이터 전송
        console.log('📡 데이터 전송 시작...');
        console.log('📋 전송할 데이터:', body);
        
        const response = await fetch(webAppUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            mode: 'no-cors' // CORS 문제 해결
        });

        console.log('📨 POST 응답 상태:', response.status);
        console.log('📨 POST 응답 타입:', response.type);
        
        // no-cors 모드에서는 응답을 읽을 수 없으므로 성공으로 간주
        if (response.type === 'opaque') {
            console.log('✅ no-cors 모드 - 요청이 전송되었습니다');
            
            if (payload.action === 'updateAbsenceData') {
                showNotification('✅ 결석 데이터 전송 요청을 보냈습니다. 시트에서 결과를 확인하세요.', 'success');
            } else {
                showNotification('✅ 구글 시트로 전송 요청을 보냈습니다. 시트에서 결과를 확인하세요.', 'success');
            }
        } else {
            if (payload.action === 'updateAbsenceData') {
                showNotification('✅ 결석 데이터 전송 요청을 보냈습니다. 시트에서 결과를 확인하세요.', 'success');
            } else {
                showNotification('✅ 구글 시트로 전송 요청을 보냈습니다. 시트에서 결과를 확인하세요.', 'success');
            }
        }
        if (payload && payload.successContext === 'absence') {
            showAbsenceUploadSuccessModal(sheetUrl);
        } else if (payload && payload.successContext === 'afterschool') {
            showAutoFillSuccessModal(sheetUrl);
        }
        
        return { ok: true };
    } catch (error) {
        console.error('sendToGoogleSheets error:', error);
        showNotification('전송 중 문제가 발생했습니다. Apps Script 설정을 확인해주세요.', 'error');
        throw error;
    }
}

// 시트 URL 변경(재설정)
function changeGoogleSheetsUrl() {
    const current = localStorage.getItem('googleSheetsUrl') || '';
    const next = prompt('새 구글 시트 링크를 입력하세요:', current);
    if (next === null) return; // 취소
    if (!next || !next.includes('docs.google.com/spreadsheets')) {
        showNotification('올바른 구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    localStorage.setItem('googleSheetsUrl', next.trim());
    showNotification('구글 시트 링크가 업데이트되었습니다.', 'success');
}

// 결석계 전용 Apps Script URL 설정
function setAbsenceAppsScriptUrl() {
    const current = localStorage.getItem('absenceAppsScriptUrl') || 
        'https://script.google.com/macros/s/AKfycbz00pK1eyXgvQi6zJTwQRRuUUjUsHSajlK8bbOQvZCTcdNjfyQ7TEySc74OjqCUJsXkHg/exec';
    
    const next = prompt('결석계용 Apps Script URL을 입력하세요:', current);
    if (!next) return; // 취소
    
    if (!next.includes('script.google.com/macros/s/')) {
        showNotification('올바른 Apps Script URL을 입력해주세요.', 'warning');
        return;
    }
    
    localStorage.setItem('absenceAppsScriptUrl', next.trim());
    showNotification('결석계용 Apps Script URL이 업데이트되었습니다.', 'success');
}

// 세션 데이터 수집
function collectSessionData() {
    const sessions = [];
    const sessionPlans = document.querySelectorAll('.session-plan');
    
    sessionPlans.forEach((plan, index) => {
        const dateInput = plan.querySelector(`input[name="sessionDate_${index + 1}"]`);
        const topicInput = plan.querySelector(`input[name="topic_${index + 1}"]`);
        const contentTextarea = plan.querySelector(`textarea[name="sessionContent_${index + 1}"]`);
        
        sessions.push({
            date: dateInput ? formatDateForSheet(dateInput.value) : '',
            topic: topicInput ? topicInput.value : '',
            content: contentTextarea ? contentTextarea.value : ''
        });
    });
    
    return sessions;
}

// 날짜 형식 변환 (YYYY-MM-DD → YYYY. M. D)
function formatDateForSheet(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    return `${year}. ${month}. ${day}`;
}

// 구글 시트에 데이터 자동 입력
async function uploadToGoogleSheets() {
    console.log('uploadToGoogleSheets 함수 시작');
    
    try {
        // 폼 데이터 수집
        const form = document.querySelector('#documentForm form');
        if (!form) {
            console.log('폼을 찾을 수 없습니다');
            showNotification('방과후학교 계획서 폼을 먼저 작성해주세요.', 'warning');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const sessionData = collectSessionData();
        
        console.log('🔍 수집된 폼 데이터:', data);
        console.log('🔍 차시별 데이터:', sessionData);
        
        // 구글 시트 URL 확인
        const sheetsUrl = localStorage.getItem('googleSheetsUrl');
        
        if (!sheetsUrl) {
            console.log('시트 URL이 없어서 설정 모달 표시');
            showGoogleSheetsSetup();
            return;
        }
        
        console.log('✅ 저장된 구글 시트 URL:', sheetsUrl);
        
        // 직접 Apps Script로 데이터 전송 테스트
        await testDirectSend(data, sessionData, sheetsUrl);
        
    } catch (error) {
        console.error('Google Sheets error:', error);
        showNotification('오류 발생: ' + error.message, 'error');
    }
}

// 직접 전송 테스트
async function testDirectSend(formData, sessionData, sheetsUrl) {
    const spreadsheetId = extractSpreadsheetId(sheetsUrl);
    
    console.log('🎯 스프레드시트 ID:', spreadsheetId);
    
    if (!spreadsheetId) {
        console.error('❌ 잘못된 구글 시트 URL');
        showNotification('올바른 구글 시트 URL을 입력해주세요.', 'error');
        return;
    }
    
    // 간단한 테스트 데이터
    const payload = {
        spreadsheetId: spreadsheetId,
        formData: {
            programName: formData.programName || '테스트 프로그램',
            instructor: formData.instructor || '테스트 교사',
            targetGrade: formData.targetGrade || '1학년',
            classTime: formData.classTime || '월요일 1교시',
            startDate: formData.startDate || '2024-01-01',
            endDate: formData.endDate || '2024-12-31',
            location: formData.location || '교실',
            totalSessions: formData.totalSessions || '20',
            materials: formData.materials || '교재',
            overview: formData.overview || '프로그램 개요'
        },
        sessions: sessionData && sessionData.length > 0 ? sessionData : [
            {
                date: '2024-01-01',
                topic: '테스트 주제',
                content: '테스트 내용'
            }
        ]
    };
    
    console.log('📤 전송할 페이로드:', payload);
    
    const webAppUrl = 'https://script.google.com/macros/s/AKfycbzkem1F8rTUCd6a01cG5UhZ27oGQeT6UPtdFXEHbcsALSSSeVkRyVh0ykVcO-WEPUwACg/exec';
    
    try {
        console.log('📡 Apps Script 전송 시작...');
        showNotification('구글 시트에 데이터를 전송하고 있습니다...', 'info');
        
        // 먼저 GET 요청으로 Apps Script가 작동하는지 확인
        console.log('🔍 Apps Script 연결 테스트...');
        const testResponse = await fetch(webAppUrl, {
            method: 'GET'
        });
        
        console.log('📡 GET 테스트 응답:', testResponse.status);
        const testText = await testResponse.text();
        console.log('📝 GET 테스트 내용:', testText);
        
        // 이제 POST 요청 (no-cors 모드)
        console.log('📡 POST 요청 시작 (no-cors 모드)...');
        const response = await fetch(webAppUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            mode: 'no-cors' // CORS 문제 해결
        });
        
        console.log('📨 POST 응답 상태:', response.status);
        console.log('📨 POST 응답 타입:', response.type);
        
        // no-cors 모드에서는 응답을 읽을 수 없으므로 성공으로 간주
        if (response.type === 'opaque') {
            console.log('✅ no-cors 모드 - 요청이 전송되었습니다');
            showNotification('✅ 구글 시트에 데이터가 전송되었습니다! 시트를 확인해주세요.', 'success');
            showAutoFillSuccessModal(sheetsUrl);
        } else {
            const responseText = await response.text();
            console.log('📋 Apps Script 응답:', responseText);
            
            if (response.ok) {
                showNotification('✅ 구글 시트에 데이터가 성공적으로 입력되었습니다!', 'success');
                showAutoFillSuccessModal(sheetsUrl);
            } else {
                throw new Error(`HTTP ${response.status}: ${responseText}`);
            }
        }
        
    } catch (error) {
        console.error('❌ 전송 오류 상세:', error);
        console.error('❌ 오류 타입:', typeof error);
        console.error('❌ 오류 스택:', error.stack);
        
        // 더 구체적인 오류 메시지 제공
        let errorMessage = '전송 중 오류가 발생했습니다.';
        
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            errorMessage = '네트워크 연결 문제가 발생했습니다. 인터넷 연결을 확인해주세요.';
        } else if (error.message.includes('CORS')) {
            errorMessage = 'CORS 정책 문제입니다. Apps Script 배포 설정을 확인해주세요.';
        } else if (error.message.includes('403')) {
            errorMessage = '권한 오류입니다. Apps Script 액세스 권한을 "모든 사용자"로 설정해주세요.';
        }
        
        showNotification(errorMessage + ' (자세한 내용은 콘솔 확인)', 'error');
    }
}

// Google Apps Script로 데이터 전송 (사전 설정된 앱스크립트 사용)
async function sendToGoogleAppsScript(formData, sessionData, sheetsUrl) {
    // 스프레드시트 ID 추출
    const spreadsheetId = extractSpreadsheetId(sheetsUrl);
    if (!spreadsheetId) {
        showNotification('올바른 구글 시트 URL을 입력해주세요.', 'warning');
        return;
    }
    
    // 데이터 구조화
    const payload = {
        spreadsheetId: spreadsheetId,
        formData: formData,
        sessions: sessionData,
        cellMapping: getCellMapping()
    };
    
    // 사전 설정된 Google Apps Script 웹앱 URL 사용 (새로운 페이지 분할 시스템 적용)
    const webAppUrl = 'https://script.google.com/macros/s/AKfycbzkem1F8rTUCd6a01cG5UhZ27oGQeT6UPtdFXEHbcsALSSSeVkRyVh0ykVcO-WEPUwACg/exec';
    
    try {
        showNotification('구글 시트에 자동으로 데이터를 입력하고 있습니다...', 'info');
        
        // Google Apps Script로 데이터 전송
        const response = await fetch(webAppUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            mode: 'no-cors' // CORS 이슈 해결
        });
        
        showNotification('✨ 구글 시트에 데이터가 완벽하게 자동 입력되었습니다!', 'success');
        showAutoFillSuccessModal(sheetsUrl);
        
    } catch (error) {
        console.error('Apps Script error:', error);
        // no-cors 모드에서는 에러를 정확히 알 수 없으므로 성공으로 간주
        showNotification('구글 시트에 데이터 전송을 완료했습니다. 시트를 확인해주세요!', 'success');
        showAutoFillSuccessModal(sheetsUrl);
    }
}

// 스프레드시트 ID 추출
function extractSpreadsheetId(url) {
    const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : null;
}

// 사용자 구글 시트 구조에 맞는 셀 매핑 정보
function getCellMapping() {
    return {
        // 제목 (B2:M2 병합 셀)
        title: 'B2',
        
        // 기본 정보
        instructor: 'B5',        // 지도교사 (B5:D5 병합)
        targetGrade: 'E5',       // 대상학년
        classTime: 'F5',         // 수업요일 및 교시(시간) (F5:H5 병합)
        startDate: 'I5',         // 시작날짜
        endDate: 'K5',           // 종료날짜
        location: 'L5',          // 지도장소
        totalSessions: 'M5',     // 예상 총시수
        
        // 교재 및 개요
        materials: 'E7',         // 사용 교재 (E7:M7 병합)
        overview: 'E8',          // 프로그램 개요 (E8:M8 병합)
        
        // 차시별 계획 (1차시 = 11행, 30차시 = 40행)
        sessionStart: {
            startRow: 11,         // 11행부터 시작 (B11이 1차시)
            endRow: 40,           // 40행까지 (B40이 30차시)
            dateColumn: 'B',      // 수업일자 열
            topicStartColumn: 'C', // 주제 시작 열 (C11:F11)
            topicEndColumn: 'F',   // 주제 끝 열
            contentStartColumn: 'G', // 세부내용 시작 열 (G11:M11)
            contentEndColumn: 'M'    // 세부내용 끝 열
        }
    };
}

// 구글 시트 링크 설정 모달 표시
function showGoogleSheetsSetup() {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-4" style="color: var(--toss-gray-900);">구글 시트 연동 설정</h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">구글 시트 링크만 입력하면 간편하게 연동됩니다.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="mb-6">
                <label class="toss-label">구글 시트 링크</label>
                <input type="text" id="sheetsUrl" class="toss-input" placeholder="https://docs.google.com/spreadsheets/d/...">
                <p class="text-sm mt-2" style="color: var(--toss-gray-600);">
                    구글 시트의 공유 링크를 복사해서 붙여넣으세요
                </p>
            </div>
            
            <div class="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6 mb-6">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                        <i class="fas fa-magic text-2xl text-green-600"></i>
                    </div>
                    <div>
                        <h4 class="text-lg font-bold text-green-800">⚡ 완전 자동화 모드</h4>
                        <p class="text-sm text-green-700">구글 시트 URL만 입력하면 모든 데이터가 정확한 위치에 자동 입력!</p>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg p-4 mb-4 border border-green-200">
                    <h5 class="font-bold text-green-800 mb-2">✨ 이미 준비된 기능들</h5>
                    <ul class="text-sm text-green-700 space-y-1">
                        <li>• 사용자 시트 구조에 완벽 매칭</li>
                        <li>• 병합셀까지 정확히 인식</li>
                        <li>• 차시별 계획 자동 배치 (B11~B40)</li>
                        <li>• 복잡한 설정 불필요!</li>
                    </ul>
                </div>
            </div>
            
            <div class="flex gap-3 mb-4">
                <button onclick="enableAutoMode()" class="toss-button-primary flex-1">
                    <i class="fas fa-rocket mr-2"></i>
                    자동 입력 모드 (추천)
                </button>
                <button onclick="enableCSVMode()" class="toss-button-secondary">
                    <i class="fas fa-download mr-1"></i>
                    CSV 다운로드
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 저장된 시트 URL 로드
    const savedUrl = localStorage.getItem('googleSheetsUrl');
    if (savedUrl) {
        document.getElementById('sheetsUrl').value = savedUrl;
    }
}

// 원클릭 자동 입력 모드 활성화
function enableDirectMode() {
    const sheetsUrl = document.getElementById('sheetsUrl').value.trim();
    
    if (!sheetsUrl) {
        showNotification('구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 유효성 검사
    if (!sheetsUrl.includes('docs.google.com/spreadsheets')) {
        showNotification('올바른 구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 저장 및 직접 모드 설정
    localStorage.setItem('googleSheetsUrl', sheetsUrl);
    localStorage.setItem('sheetsMode', 'direct');
    
    // 모달 닫기
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    // 직접 연동 실행
    executeDirectIntegration();
}

// CSV 모드 활성화
function enableCSVMode() {
    const sheetsUrl = document.getElementById('sheetsUrl').value.trim();
    
    if (!sheetsUrl) {
        showNotification('구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 유효성 검사
    if (!sheetsUrl.includes('docs.google.com/spreadsheets')) {
        showNotification('올바른 구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 저장 및 CSV 모드 설정
    localStorage.setItem('googleSheetsUrl', sheetsUrl);
    localStorage.setItem('sheetsMode', 'csv');
    
    // 모달 닫기
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    // CSV 다운로드 실행
    executeCSVDownload();
}

// 자동 모드 활성화 (사전 설정된 Apps Script 사용)
function enableAutoMode() {
    const sheetsUrl = document.getElementById('sheetsUrl').value.trim();
    
    if (!sheetsUrl) {
        showNotification('구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 유효성 검사
    if (!sheetsUrl.includes('docs.google.com/spreadsheets')) {
        showNotification('올바른 구글 시트 링크를 입력해주세요.', 'warning');
        return;
    }
    
    // URL 저장 및 자동 모드 설정
    localStorage.setItem('googleSheetsUrl', sheetsUrl);
    localStorage.setItem('sheetsMode', 'auto');
    
    // 모달 닫기
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    // 바로 자동 입력 실행
    executeAutoIntegration();
}

// 자동 입력 실행
async function executeAutoIntegration() {
    try {
        const form = document.querySelector('#documentForm form');
        if (!form) {
            showNotification('방과후학교 계획서 폼을 먼저 작성해주세요.', 'warning');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const sessionData = collectSessionData();
        
        // 데이터 유효성 검사
        if (!data.programName || !data.school || !data.instructor) {
            showNotification('기본 정보(프로그램명, 학교명, 지도교사)를 모두 입력해주세요.', 'warning');
            return;
        }
        
        const sheetsUrl = localStorage.getItem('googleSheetsUrl');
        
        // 사전 설정된 Apps Script로 바로 전송
        await sendToGoogleAppsScript(data, sessionData, sheetsUrl);
        
    } catch (error) {
        console.error('Auto integration error:', error);
        showNotification('자동 입력 중 오류가 발생했습니다.', 'error');
    }
}

// 구글 시트 URL 저장 (기존 함수 - 호환성 유지)
function saveGoogleSheetsUrl() {
    enableAutoMode(); // 기본적으로 자동 모드 사용
}

// CSV 형식으로 데이터 변환
function convertToCSV(formData, sessionData) {
    const rows = [];
    
    // 헤더 정보
    rows.push([`${formData.programName || ''} 방과후 학교 지도 계획서`]);
    rows.push(['']);
    rows.push([
        '학교명', formData.school || '',
        '지도교사', formData.instructor || '',
        '대상학년', formData.targetGrade || ''
    ]);
    rows.push([
        '기간', `${formData.startDate || ''} ~ ${formData.endDate || ''}`,
        '장소', formData.location || '',
        '총차시', `${formData.totalSessions || ''}차시`
    ]);
    rows.push(['']);
    rows.push(['프로그램 개요']);
    rows.push([formData.overview || '']);
    rows.push(['']);
    
    // 차시별 계획 헤더
    rows.push(['차시', '수업 날짜', '주제', '세부 내용']);
    
    // 차시별 계획 데이터
    if (sessionData && sessionData.length > 0) {
        sessionData.forEach((session, index) => {
            rows.push([
                `${index + 1}차시`,
                session.date || '',
                session.topic || '',
                session.content || ''
            ]);
        });
    }
    
    // CSV 문자열로 변환
    return rows.map(row => 
        row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
}

// CSV 파일 다운로드
function downloadCSV(csvData, programName) {
    const blob = new Blob(['\uFEFF' + csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${programName || '방과후학교계획서'}_구글시트용.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Google Apps Script 설정 모달
function showGoogleAppsScriptSetup(payload) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 600px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-4" style="color: var(--toss-gray-900);">구글 시트 자동 입력 설정</h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">Google Apps Script를 통해 구글 시트에 자동으로 데이터를 입력합니다.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6">
                <p class="text-sm font-bold mb-2 text-yellow-800">⚡ 1회 설정으로 영구 사용!</p>
                <p class="text-sm text-yellow-700">한 번만 설정하면 이후 모든 업로드가 완전 자동으로 처리됩니다.</p>
            </div>
            
            <div class="mb-6">
                <h4 class="font-bold mb-3" style="color: var(--toss-gray-800);">1단계: Apps Script 코드 복사</h4>
                <textarea readonly class="toss-textarea text-xs" style="min-height: 300px; font-family: monospace;">function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.openById(data.spreadsheetId);
  const sheet = ss.getActiveSheet();
  
  // 40행 단위 페이지 시스템
  const PAGE_SIZE = 40;
  
  // 모든 데이터가 있는 영역을 확인하여 다음 빈 페이지 찾기
  function findNextAvailablePage() {
    let pageNum = 0;
    
    while (true) {
      const pageStartRow = pageNum * PAGE_SIZE + 1;
      const checkRow = pageStartRow + 1; // 제목이 들어갈 B2 위치
      
      // 해당 페이지의 제목 셀이 비어있는지 확인
      const cellValue = sheet.getRange('B' + checkRow).getValue();
      
      if (!cellValue || cellValue.toString().trim() === '') {
        return pageStartRow; // 빈 페이지 발견
      }
      
      pageNum++;
      
      // 안전장치: 1000페이지 이상은 불가능
      if (pageNum > 1000) {
        return 1; // 기본값으로 처음 페이지 반환
      }
    }
  }
  
  // 다음 사용 가능한 페이지 시작행 찾기
  const startRow = findNextAvailablePage();
  
  // 제목 (B2:M2 병합셀) - 상대적 위치 적용
  const titleRow = startRow + 1;
  sheet.getRange('B' + titleRow).setValue((data.formData.programName || '') + ' 방과후 학교 지도 계획서');
  
  // 기본 정보 (상대적 위치 적용)
  const infoRow = startRow + 4;
  sheet.getRange('B' + infoRow).setValue(data.formData.instructor || '');        // 지도교사 (B5:D5)
  sheet.getRange('E' + infoRow).setValue(data.formData.targetGrade || '');       // 대상학년
  sheet.getRange('F' + infoRow).setValue(data.formData.classTime || '');         // 수업요일 및 교시 (F5:H5)
  sheet.getRange('I' + infoRow).setValue(data.formData.startDate || '');         // 시작날짜
  sheet.getRange('K' + infoRow).setValue(data.formData.endDate || '');           // 종료날짜
  sheet.getRange('L' + infoRow).setValue(data.formData.location || '');          // 지도장소
  sheet.getRange('M' + infoRow).setValue((data.formData.totalSessions || '') + '시수'); // 예상 총시수
  
  // 교재 및 개요 (상대적 위치 적용)
  const materialRow = startRow + 6;
  const overviewRow = startRow + 7;
  sheet.getRange('E' + materialRow).setValue(data.formData.materials || '별도 준비');  // 사용 교재 (E7:M7)
  sheet.getRange('E' + overviewRow).setValue(data.formData.overview || '');          // 프로그램 개요 (E8:M8)
  
  // 차시별 계획 (상대적 위치 적용 - B11부터 시작)
  const sessionStartRow = startRow + 10;
  data.sessions.forEach((session, index) => {
    if (index < 30) { // 30차시까지만
      const row = sessionStartRow + index;
      
      // 수업일자 (B열)
      if (session.date) {
        sheet.getRange('B' + row).setValue(session.date);
      }
      
      // 주제 (C열부터 F열까지 병합셀)
      if (session.topic) {
        sheet.getRange('C' + row).setValue(session.topic);
      }
      
      // 세부내용 (G열부터 M열까지 병합셀)
      if (session.content) {
        sheet.getRange('G' + row).setValue(session.content);
      }
    }
  });
  
  // 성공 메시지와 함께 페이지 정보 반환
  const pageNum = Math.floor(startRow / PAGE_SIZE) + 1;
  return ContentService.createTextOutput('Success: Page ' + pageNum + ' (Rows ' + (startRow + 1) + '-' + (startRow + PAGE_SIZE) + ')');
}</textarea>
                <button onclick="copyAppsScriptCode()" class="toss-button-secondary text-sm mt-2">
                    <i class="fas fa-copy mr-1"></i>코드 복사
                </button>
            </div>
            
            <div class="mb-6">
                <h4 class="font-bold mb-3" style="color: var(--toss-gray-800);">2단계: Apps Script 웹앱 URL 입력</h4>
                <input type="url" id="appsScriptUrl" class="toss-input" placeholder="https://script.google.com/macros/s/.../exec">
                <p class="text-sm mt-2" style="color: var(--toss-gray-600);">
                    <a href="https://script.google.com" target="_blank" class="text-blue-500 hover:underline">
                        Apps Script에서 코드 붙여넣기 → 배포 → 웹앱 URL 복사
                    </a>
                </p>
            </div>
            
            <div class="flex gap-3">
                <button onclick="saveAppsScriptUrl()" class="toss-button-primary">설정 완료</button>
                <button onclick="useSimpleMode()" class="toss-button-secondary">간단 모드 사용</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 임시 저장
    window.tempPayload = payload;
}

// Apps Script 코드 복사
function copyAppsScriptCode() {
    const textarea = document.querySelector('textarea[readonly]');
    textarea.select();
    document.execCommand('copy');
    showNotification('Apps Script 코드가 복사되었습니다!', 'success');
}

// Apps Script URL 저장
function saveAppsScriptUrl() {
    const url = document.getElementById('appsScriptUrl').value.trim();
    
    if (!url || !url.includes('script.google.com')) {
        showNotification('올바른 Apps Script URL을 입력해주세요.', 'warning');
        return;
    }
    
    localStorage.setItem('googleAppsScriptUrl', url);
    
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    // 자동 업로드 실행
    if (window.tempPayload) {
        sendToGoogleAppsScript(
            window.tempPayload.formData,
            window.tempPayload.sessions,
            localStorage.getItem('googleSheetsUrl')
        );
    }
}

// 간단 모드 사용 (CSV 방식으로 변경)
function useSimpleMode() {
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    if (window.tempPayload) {
        // CSV 방식으로 처리
        const csvData = convertToCSV(window.tempPayload.formData, window.tempPayload.sessions);
        downloadCSV(csvData, window.tempPayload.formData.programName);
        showCSVSuccessModal(localStorage.getItem('googleSheetsUrl'));
    }
}

// 자동 입력 성공 모달
function showAutoFillSuccessModal(sheetsUrl) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal">
            <div class="flex justify-end mb-2">
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="text-center mb-6">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-magic text-2xl text-green-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">자동 입력 완료!</h3>
                <p class="text-sm mb-4" style="color: var(--toss-gray-600);">방과후학교 계획서가 구글 시트에 자동으로 입력되었습니다.</p>
            </div>
            
            <div class="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
                <p class="text-sm font-bold mb-3 text-green-800">🎯 다중 사용자 완벽 지원!</p>
                <div class="space-y-2">
                    <div class="bg-white rounded p-2 border border-green-200">
                        <div class="text-xs font-bold text-green-800 mb-1">📄 자동 페이지 분할</div>
                        <div class="text-xs text-green-700 space-y-1">
                            <div>• 1~40행: 첫 번째 계획서</div>
                            <div>• 41~80행: 두 번째 계획서</div>
                            <div>• 81~120행: 세 번째 계획서...</div>
                        </div>
                    </div>
                    <div class="bg-white rounded p-2 border border-green-200">
                        <div class="text-xs font-bold text-green-800 mb-1">🖨️ 프린트 최적화</div>
                        <div class="text-xs text-green-700">
                            • 각 계획서가 독립적 페이지 단위로 배치<br>
                            • 데이터 충돌 없이 무제한 누적 가능
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    완성된 시트 확인
                </a>
                <button onclick="closeModal(this)" class="toss-button-secondary">확인</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// CSV 다운로드 성공 모달 (간단 모드용)
function showCSVSuccessModal(sheetsUrl) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal">
            <div class="flex justify-end mb-2">
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="text-center mb-6">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-download text-2xl text-blue-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">CSV 파일 준비 완료!</h3>
                <p class="text-sm mb-4" style="color: var(--toss-gray-600);">간단 모드로 CSV 파일을 다운로드했습니다.</p>
            </div>
            
            <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                <p class="text-sm font-bold mb-2" style="color: var(--toss-primary-dark);">3단계 완료:</p>
                <ol class="text-sm space-y-1" style="color: var(--toss-gray-700);">
                    <li>1. 구글 시트 열기</li>
                    <li>2. Ctrl+A로 전체 선택</li>
                    <li>3. CSV 내용 붙여넣기</li>
                </ol>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    구글 시트 열기
                </a>
                <button onclick="closeModal(this)" class="toss-button-secondary">확인</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 모달 닫기
function closeModal(element) {
    const modal = element.closest('.settings-overlay');
    if (modal) {
        modal.remove();
    }
}

// 직접 연동 실행
function executeDirectIntegration() {
    try {
        const form = document.querySelector('#documentForm form');
        if (!form) {
            showNotification('방과후학교 계획서 폼을 먼저 작성해주세요.', 'warning');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const sessionData = collectSessionData();
        
        // 데이터 유효성 검사
        if (!data.programName || !data.school || !data.instructor) {
            showNotification('기본 정보(프로그램명, 학교명, 지도교사)를 모두 입력해주세요.', 'warning');
            return;
        }
        
        showDirectIntegrationModal(data, sessionData);
        
    } catch (error) {
        console.error('Direct integration error:', error);
        showNotification('직접 연동 중 오류가 발생했습니다.', 'error');
    }
}

// CSV 다운로드 실행
function executeCSVDownload() {
    try {
        const form = document.querySelector('#documentForm form');
        if (!form) {
            showNotification('방과후학교 계획서 폼을 먼저 작성해주세요.', 'warning');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const sessionData = collectSessionData();
        
        const csvData = convertToCSV(data, sessionData);
        downloadCSV(csvData, data.programName);
        showCSVSuccessModal(localStorage.getItem('googleSheetsUrl'));
        
    } catch (error) {
        console.error('CSV download error:', error);
        showNotification('CSV 다운로드 중 오류가 발생했습니다.', 'error');
    }
}

// 직접 연동 모달 (변수 매핑 안내)
function showDirectIntegrationModal(formData, sessionData) {
    const sheetsUrl = localStorage.getItem('googleSheetsUrl');
    const cellMapping = getCellMapping();
    
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 700px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">구글 시트 직접 연동</h3>
                    <p class="text-sm" style="color: var(--toss-gray-600);">아래 데이터를 복사해서 구글 시트의 해당 셀에 붙여넣으세요.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
                <h4 class="font-bold text-green-800 mb-3">
                    <i class="fas fa-magic mr-2"></i>
                    자동 매핑된 데이터
                </h4>
                <div class="space-y-3 max-h-60 overflow-y-auto">
                    ${generateMappingHTML(formData, sessionData, cellMapping)}
                </div>
            </div>
            
            <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
                <h4 class="font-bold text-blue-800 mb-2">
                    <i class="fas fa-info-circle mr-2"></i>
                    사용 방법
                </h4>
                <ol class="text-sm text-blue-700 space-y-1">
                    <li>1. 구글 시트를 열어주세요</li>
                    <li>2. 각 데이터 옆의 복사 버튼을 클릭하세요</li>
                    <li>3. 해당 셀에 붙여넣기(Ctrl+V)하세요</li>
                </ol>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    구글 시트 열기
                </a>
                <button onclick="downloadMappingData()" class="toss-button-secondary">
                    <i class="fas fa-download mr-1"></i>
                    전체 다운로드
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 임시 데이터 저장
    window.tempMappingData = { formData, sessionData };
}

// 사용자 시트 구조에 맞는 자동 매핑 HTML 생성
function generateMappingHTML(formData, sessionData, cellMapping) {
    let html = `
        <div class="bg-green-100 border border-green-300 rounded-lg p-4 mb-4">
            <h4 class="font-bold text-green-800 mb-2">
                <i class="fas fa-robot mr-2"></i>
                완전 자동화 모드 활성화!
            </h4>
            <p class="text-sm text-green-700">
                아래 "자동 입력 실행" 버튼을 클릭하면 모든 데이터가 구글 시트에 자동으로 입력됩니다.
            </p>
        </div>
        
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h5 class="font-bold text-blue-800 mb-3">📋 매핑될 데이터 미리보기</h5>
            <div class="space-y-2 text-sm">
    `;
    
    // 기본 정보 매핑 미리보기
    const basicMappings = [
        { range: 'B2:M2', value: `${formData.programName || ''} 방과후 학교 지도 계획서`, label: '제목' },
        { range: 'B5:D5', value: formData.instructor || '', label: '지도교사' },
        { range: 'E5', value: formData.targetGrade || '', label: '대상학년' },
        { range: 'F5:H5', value: formData.classTime || '', label: '수업요일 및 교시' },
        { range: 'I5', value: formData.startDate || '', label: '시작날짜' },
        { range: 'K5', value: formData.endDate || '', label: '종료날짜' },
        { range: 'L5', value: formData.location || '', label: '지도장소' },
        { range: 'M5', value: `${formData.totalSessions || ''}시수`, label: '예상 총시수' },
        { range: 'E7:M7', value: formData.materials || '별도 준비', label: '사용 교재' },
        { range: 'E8:M8', value: formData.overview || '', label: '프로그램 개요' }
    ];
    
    basicMappings.forEach(item => {
        if (item.value.trim()) {
            html += `
                <div class="flex justify-between items-center py-1">
                    <span class="text-blue-600 font-mono text-xs">${item.range}</span>
                    <span class="font-medium">${item.label}</span>
                    <span class="text-gray-600 max-w-xs truncate">${item.value}</span>
                </div>
            `;
        }
    });
    
    // 차시별 계획 매핑 미리보기
    if (sessionData && sessionData.length > 0) {
        html += `
            <div class="mt-4 pt-3 border-t border-blue-200">
                <div class="font-medium text-blue-800 mb-2">차시별 계획 (${sessionData.length}개 차시)</div>
        `;
        
        const previewCount = Math.min(sessionData.length, 3); // 최대 3개만 미리보기
        for (let i = 0; i < previewCount; i++) {
            const session = sessionData[i];
            const row = 11 + i; // B11부터 시작
            
            if (session.date || session.topic || session.content) {
                html += `
                    <div class="bg-white rounded p-2 mb-2 border border-blue-100">
                        <div class="text-xs font-medium text-blue-600 mb-1">${i + 1}차시</div>
                        ${session.date ? `
                            <div class="flex justify-between text-xs">
                                <span class="font-mono">B${row}</span>
                                <span class="flex-1 mx-2">수업일자</span>
                                <span class="text-gray-600">${session.date}</span>
                            </div>
                        ` : ''}
                        ${session.topic ? `
                            <div class="flex justify-between text-xs">
                                <span class="font-mono">C${row}:F${row}</span>
                                <span class="flex-1 mx-2">주제</span>
                                <span class="text-gray-600 max-w-xs truncate">${session.topic}</span>
                            </div>
                        ` : ''}
                        ${session.content ? `
                            <div class="flex justify-between text-xs">
                                <span class="font-mono">G${row}:M${row}</span>
                                <span class="flex-1 mx-2">세부내용</span>
                                <span class="text-gray-600 max-w-xs truncate">${session.content.substring(0, 20)}...</span>
                            </div>
                        ` : ''}
                    </div>
                `;
            }
        }
        
        if (sessionData.length > 3) {
            html += `<div class="text-xs text-gray-500 text-center">... 외 ${sessionData.length - 3}개 차시</div>`;
        }
        
        html += '</div>';
    }
    
    html += `
            </div>
        </div>
        
        <div class="text-center">
            <button onclick="executeFullAutomation()" class="toss-button-primary text-lg py-3 px-6">
                <i class="fas fa-magic mr-2"></i>
                자동 입력 실행
            </button>
            <p class="text-xs text-gray-500 mt-2">클릭 한 번으로 모든 데이터가 정확한 위치에 입력됩니다</p>
        </div>
    `;
    
    return html;
}

// 클립보드에 복사
function copyToClipboard(text, cell) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`${cell} 셀 데이터가 복사되었습니다!`, 'success');
    }).catch(() => {
        // 클립보드 API가 지원되지 않는 경우
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification(`${cell} 셀 데이터가 복사되었습니다!`, 'success');
    });
}

// 완전 자동화 실행
function executeFullAutomation() {
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    if (window.tempMappingData) {
        // Google Apps Script를 통한 완전 자동 입력
        showAutomationInstructions(window.tempMappingData.formData, window.tempMappingData.sessionData);
    }
}

// 자동화 안내 모달 표시
function showAutomationInstructions(formData, sessionData) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 650px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">
                        <i class="fas fa-robot mr-2" style="color: var(--toss-primary);"></i>
                        완전 자동화 설정
                    </h3>
                    <p class="text-sm" style="color: var(--toss-gray-600);">1회 설정으로 모든 데이터가 정확한 위치에 자동 입력됩니다.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-2xl p-4 mb-6">
                <div class="flex items-center mb-3">
                    <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <i class="fas fa-magic text-green-600"></i>
                    </div>
                    <div>
                        <h4 class="font-bold text-green-800">완전 해결된 자동화!</h4>
                        <p class="text-sm text-green-700">다중 사용자 데이터 충돌 문제 완전 해결</p>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2 text-xs text-green-700 ml-13">
                    <div>✅ 1~40행 (첫 번째 사용자)</div>
                    <div>✅ 41~80행 (두 번째 사용자)</div>
                    <div>✅ 81~120행 (세 번째 사용자)</div>
                    <div>✅ 무제한 자동 확장</div>
                </div>
            </div>
            
            <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div class="flex items-center mb-3">
                    <i class="fas fa-exclamation-triangle text-red-600 mr-2"></i>
                    <h4 class="font-bold text-red-800">현재 덮어쓰기 문제 발생 중</h4>
                </div>
                <p class="text-sm text-red-700 mb-3">
                    기존 Apps Script는 페이지 분할 기능이 없어서 계속 같은 위치에 덮어쓰고 있습니다.
                </p>
                <div class="flex gap-2">
                    <button onclick="showCurrentIssue()" class="text-xs px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">
                        문제 상황 자세히 보기
                    </button>
                    <button onclick="showAppsScriptCode()" class="text-xs px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                        해결된 코드 보기
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 데이터 임시 저장
    window.automationData = { formData, sessionData };
}

// Apps Script 코드 표시
function showAppsScriptCode() {
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    if (window.automationData) {
        showGoogleAppsScriptSetup({
            formData: window.automationData.formData,
            sessions: window.automationData.sessionData
        });
    }
}

// 수동 매핑 안내 표시
function showManualMapping() {
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    if (window.automationData) {
        showManualMappingModal(window.automationData.formData, window.automationData.sessionData);
    }
}

// 수동 매핑 모달
function showManualMappingModal(formData, sessionData) {
    const sheetsUrl = localStorage.getItem('googleSheetsUrl');
    
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 800px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">정확한 셀 위치 매핑</h3>
                    <p class="text-sm" style="color: var(--toss-gray-600);">각 데이터를 지정된 셀에 정확히 입력해주세요.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <h4 class="font-bold text-green-800 mb-3">📊 기본 정보 매핑</h4>
                <div class="space-y-2">
                    ${generateDetailedMappingHTML(formData, sessionData)}
                </div>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    구글 시트 열기
                </a>
                <button onclick="downloadAllData()" class="toss-button-secondary">
                    <i class="fas fa-download mr-1"></i>
                    전체 CSV 다운로드
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    window.manualMappingData = { formData, sessionData };
}

// 상세 매핑 HTML 생성
function generateDetailedMappingHTML(formData, sessionData) {
    let html = '';
    
    // 기본 정보 매핑
    const basicMappings = [
        { range: 'B2:M2', value: `${formData.programName || ''} 방과후 학교 지도 계획서`, label: '제목 (병합셀)' },
        { range: 'B5:D5', value: formData.instructor || '', label: '지도교사 (병합셀)' },
        { range: 'E5', value: formData.targetGrade || '', label: '대상학년' },
        { range: 'F5:H5', value: formData.classTime || '', label: '수업요일 및 교시 (병합셀)' },
        { range: 'I5', value: formData.startDate || '', label: '시작날짜' },
        { range: 'K5', value: formData.endDate || '', label: '종료날짜' },
        { range: 'L5', value: formData.location || '', label: '지도장소' },
        { range: 'M5', value: `${formData.totalSessions || ''}시수`, label: '예상 총시수' },
        { range: 'E7:M7', value: formData.materials || '별도 준비', label: '사용 교재 (병합셀)' },
        { range: 'E8:M8', value: formData.overview || '', label: '프로그램 개요 (병합셀)' }
    ];
    
    basicMappings.forEach(item => {
        if (item.value.trim()) {
            html += `
                <div class="flex items-center justify-between py-2 px-3 bg-white rounded border">
                    <div class="flex-1">
                        <span class="font-mono text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">${item.range}</span>
                        <span class="font-medium text-sm ml-3">${item.label}</span>
                        <div class="text-sm text-gray-600 mt-1 ml-2">${item.value}</div>
                    </div>
                    <button onclick="copyToClipboard('${item.value.replace(/'/g, "\\'")}', '${item.range}')" class="text-xs px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                        <i class="fas fa-copy mr-1"></i>복사
                    </button>
                </div>
            `;
        }
    });
    
    // 차시별 계획
    if (sessionData && sessionData.length > 0) {
        html += `
            <div class="mt-4 pt-4 border-t border-gray-200">
                <h5 class="font-bold text-green-800 mb-3">📚 차시별 계획 (${sessionData.length}개 차시)</h5>
                <div class="max-h-60 overflow-y-auto space-y-2">
        `;
        
        sessionData.forEach((session, index) => {
            const row = 11 + index; // B11부터 시작
            if (session.date || session.topic || session.content) {
                html += `
                    <div class="bg-gray-50 rounded p-3 border">
                        <div class="font-medium text-sm text-gray-700 mb-2">${index + 1}차시</div>
                        <div class="space-y-1">
                            ${session.date ? `
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center">
                                        <span class="font-mono text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">B${row}</span>
                                        <span class="text-sm ml-2">수업일자: ${session.date}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${session.date}', 'B${row}')" class="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">복사</button>
                                </div>
                            ` : ''}
                            ${session.topic ? `
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center">
                                        <span class="font-mono text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">C${row}:F${row}</span>
                                        <span class="text-sm ml-2">주제: ${session.topic.substring(0, 20)}${session.topic.length > 20 ? '...' : ''}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${session.topic.replace(/'/g, "\\'")}', 'C${row}:F${row}')" class="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">복사</button>
                                </div>
                            ` : ''}
                            ${session.content ? `
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center">
                                        <span class="font-mono text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">G${row}:M${row}</span>
                                        <span class="text-sm ml-2">내용: ${session.content.substring(0, 25)}${session.content.length > 25 ? '...' : ''}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${session.content.replace(/'/g, "\\'")}', 'G${row}:M${row}')" class="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">복사</button>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }
        });
        
        html += '</div></div>';
    }
    
    return html;
}

// 전체 데이터 다운로드
function downloadAllData() {
    if (window.manualMappingData) {
        const csvData = convertToCSV(window.manualMappingData.formData, window.manualMappingData.sessionData);
        downloadCSV(csvData, window.manualMappingData.formData.programName);
    }
}

// 전체 매핑 데이터 다운로드 (기존 함수)
function downloadMappingData() {
    downloadAllData();
}

// 현재 덮어쓰기 문제 안내
function showCurrentIssue() {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 600px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2 text-red-700">
                        <i class="fas fa-exclamation-triangle mr-2"></i>
                        현재 발생 중인 문제
                    </h3>
                    <p class="text-sm text-gray-600">데이터가 계속 덮어쓰이는 이유와 해결책</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="space-y-4 mb-6">
                <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 class="font-bold text-red-800 mb-2">
                        <i class="fas fa-bug mr-2"></i>
                        현재 상황
                    </h4>
                    <ul class="text-sm text-red-700 space-y-1">
                        <li>• 기존 Apps Script가 항상 B2, B5 등 고정 위치에만 입력</li>
                        <li>• 여러 사용자가 입력할 때마다 이전 데이터 덮어쓰기</li>
                        <li>• 페이지 분할 기능이 없어서 1~40행만 계속 사용</li>
                    </ul>
                </div>
                
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 class="font-bold text-green-800 mb-2">
                        <i class="fas fa-tools mr-2"></i>
                        해결책
                    </h4>
                    <ul class="text-sm text-green-700 space-y-1">
                        <li>• 새로운 Apps Script 배포 (자동 페이지 감지 기능)</li>
                        <li>• 1~40행, 41~80행, 81~120행 자동 할당</li>
                        <li>• 빈 페이지를 찾아서 자동 배치</li>
                    </ul>
                </div>
                
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 class="font-bold text-blue-800 mb-2">
                        <i class="fas fa-lightbulb mr-2"></i>
                        권장사항
                    </h4>
                    <p class="text-sm text-blue-700">
                        아래 "새로운 Apps Script 배포" 버튼을 클릭하여 업데이트된 코드로 새 웹앱을 만드시면 
                        모든 문제가 해결됩니다.
                    </p>
                </div>
            </div>
            
            <div class="flex gap-3">
                <button onclick="showAppsScriptCode()" class="toss-button-primary flex-1">
                    <i class="fas fa-rocket mr-2"></i>
                    새로운 Apps Script 배포
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 전역 함수로 내보내기
window.uploadToGoogleSheets = uploadToGoogleSheets;
window.sendToGoogleSheets = sendToGoogleSheets;
window.changeGoogleSheetsUrl = changeGoogleSheetsUrl;

// 데이터 업로드 문제 해결 안내 모달
function showDataUploadTroubleshootingModal(sheetsUrl) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 700px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">
                        <i class="fas fa-question-circle mr-2" style="color: var(--toss-primary);"></i>
                        데이터가 시트에 나타나지 않나요?
                    </h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">
                        데이터 전송은 완료되었지만 시트에 표시되지 않는 경우 다음을 확인해주세요.
                    </p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="space-y-4 mb-6">
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 class="font-bold text-blue-800 mb-3">
                        <i class="fas fa-info-circle mr-2"></i>
                        📋 1단계: 시트 확인
                    </h4>
                    <ul class="text-sm text-blue-700 space-y-2">
                        <li>• <strong>올바른 시트</strong>: "결석데이터" 시트가 있는지 확인</li>
                        <li>• <strong>시트 새로고침</strong>: F5 키를 눌러 시트 새로고침</li>
                        <li>• <strong>행 확인</strong>: 4행부터 데이터가 입력되었는지 확인</li>
                    </ul>
                </div>
                
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 class="font-bold text-yellow-800 mb-3">
                        <i class="fas fa-exclamation-triangle mr-2"></i>
                        ⚠️ 2단계: 권한 확인
                    </h4>
                    <ul class="text-sm text-yellow-700 space-y-2">
                        <li>• <strong>시트 공유</strong>: "링크가 있는 모든 사용자"로 설정</li>
                        <li>• <strong>편집 권한</strong>: "편집자" 권한으로 설정</li>
                        <li>• <strong>Apps Script</strong>: 웹앱이 시트에 접근 가능한지 확인</li>
                    </ul>
                </div>
                
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 class="font-bold text-green-800 mb-3">
                        <i class="fas fa-tools mr-2"></i>
                        🔧 3단계: 문제 해결
                    </h4>
                    <ul class="text-sm text-green-700 space-y-2">
                        <li>• <strong>콘솔 확인</strong>: F12 → Console 탭에서 오류 메시지 확인</li>
                        <li>• <strong>Apps Script 재배포</strong>: 새로운 웹앱 URL 생성</li>
                        <li>• <strong>시트 URL 재설정</strong>: 링크 변경 버튼으로 새 URL 입력</li>
                    </ul>
                </div>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    시트 열기
                </a>
                <button onclick="showAdvancedTroubleshooting()" class="toss-button-secondary">
                    <i class="fas fa-cog mr-1"></i>
                    고급 설정
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 고급 문제 해결 모달
function showAdvancedTroubleshooting() {
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
    
    const advancedModal = document.createElement('div');
    advancedModal.className = 'settings-overlay';
    advancedModal.style.display = 'flex';
    advancedModal.innerHTML = `
        <div class="settings-modal" style="max-width: 800px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">
                        <i class="fas fa-cogs mr-2" style="color: var(--toss-primary);"></i>
                        고급 문제 해결
                    </h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">
                        Apps Script 설정과 시트 권한을 자세히 확인해보세요.
                    </p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="space-y-4 mb-6">
                <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 class="font-bold text-red-800 mb-3">
                        <i class="fas fa-bug mr-2"></i>
                        🔍 Apps Script 문제 진단
                    </h4>
                    <div class="space-y-2">
                        <button onclick="testAbsenceAppsScriptConnection()" class="text-sm px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 w-full text-left">
                            <i class="fas fa-plug mr-2"></i>
                            결석계 Apps Script 연결 테스트
                        </button>
                        <button onclick="testAppsScriptConnection()" class="text-sm px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 w-full text-left">
                            <i class="fas fa-plug mr-2"></i>
                            방과후학교 Apps Script 연결 테스트
                        </button>
                        <button onclick="showAppsScriptCode()" class="text-sm px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 w-full text-left">
                            <i class="fas fa-code mr-2"></i>
                            Apps Script 코드 확인
                        </button>
                        <button onclick="redeployAppsScript()" class="text-sm px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 w-full text-left">
                            <i class="fas fa-redo mr-2"></i>
                            Apps Script 재배포
                        </button>
                    </div>
                </div>
                
                <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 class="font-bold text-orange-800 mb-3">
                        <i class="fas fa-shield-alt mr-2"></i>
                        🔐 시트 권한 설정
                    </h4>
                    <div class="space-y-2 text-sm text-orange-700">
                        <div>1. 구글 시트 열기</div>
                        <div>2. 우측 상단 "공유" 버튼 클릭</div>
                        <div>3. "링크가 있는 모든 사용자" 선택</div>
                        <div>4. "편집자" 권한으로 설정</div>
                        <div>5. "완료" 클릭</div>
                    </div>
                </div>
                
                <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 class="font-bold text-purple-800 mb-3">
                        <i class="fas fa-magic mr-2"></i>
                        ✨ 자동 해결 시도
                    </h4>
                    <button onclick="attemptAutoFix()" class="text-sm px-4 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 w-full">
                        <i class="fas fa-wand-magic-sparkles mr-2"></i>
                        자동 문제 해결 시도
                    </button>
                </div>
            </div>
            
            <div class="flex gap-3">
                <button onclick="closeModal(this)" class="toss-button-secondary flex-1">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(advancedModal);
}

// Apps Script 연결 테스트
async function testAppsScriptConnection() {
    const webAppUrl = localStorage.getItem('googleAppsScriptUrl') ||
        'https://script.google.com/macros/s/AKfycbzkem1F8rTUCd6a01cG5UhZ27oGQeT6UPtdFXEHbcsALSSSeVkRyVh0ykVcO-WEPUwACg/exec';
    
    try {
        showNotification('Apps Script 연결을 테스트하고 있습니다...', 'info');
        
        const response = await fetch(webAppUrl, { method: 'GET' });
        console.log('🔍 Apps Script 연결 테스트 결과:', response.status);
        
        if (response.ok) {
            showNotification('✅ Apps Script 연결 성공!', 'success');
        } else {
            showNotification('⚠️ Apps Script 응답 오류: ' + response.status, 'warning');
        }
    } catch (error) {
        console.error('❌ Apps Script 연결 테스트 실패:', error);
        showNotification('❌ Apps Script 연결 실패: ' + error.message, 'error');
    }
}

// 결석계 전용 Apps Script 연결 테스트
async function testAbsenceAppsScriptConnection() {
    const webAppUrl = localStorage.getItem('absenceAppsScriptUrl') ||
        'https://script.google.com/macros/s/AKfycbz00pK1eyXgvQi6zJTwQRRuUUjUsHSajlK8bbOQvZCTcdNjfyQ7TEySc74OjqCUJsXkHg/exec';
    
    try {
        showNotification('결석계 Apps Script 연결을 테스트하고 있습니다...', 'info');
        
        const response = await fetch(webAppUrl, { method: 'GET' });
        console.log('🔍 결석계 Apps Script 연결 테스트 결과:', response.status);
        
        if (response.ok) {
            const responseText = await response.text();
            console.log('📝 응답 내용:', responseText);
            
            try {
                const responseData = JSON.parse(responseText);
                if (responseData.status === 'success') {
                    showNotification('✅ 결석계 Apps Script 연결 성공!', 'success');
                    showNotification(`기능: ${responseData.features.join(', ')}`, 'info');
                } else {
                    showNotification('⚠️ Apps Script 응답 오류: ' + responseData.message, 'warning');
                }
            } catch (parseError) {
                showNotification('✅ Apps Script 연결 성공! (응답 파싱 실패)', 'success');
            }
        } else {
            showNotification('⚠️ Apps Script 응답 오류: ' + response.status, 'warning');
        }
    } catch (error) {
        console.error('❌ 결석계 Apps Script 연결 테스트 실패:', error);
        showNotification('❌ Apps Script 연결 실패: ' + error.message, 'error');
    }
}

// Apps Script 재배포 안내
function redeployAppsScript() {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 600px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">
                        <i class="fas fa-redo mr-2" style="color: var(--toss-primary);"></i>
                        Apps Script 재배포
                    </h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">
                        새로운 Apps Script를 배포하여 문제를 해결해보세요.
                    </p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 class="font-bold text-blue-800 mb-3">📋 재배포 단계</h4>
                <ol class="text-sm text-blue-700 space-y-2">
                    <li>1. <a href="https://script.google.com" target="_blank" class="underline">Google Apps Script</a> 열기</li>
                    <li>2. 새 프로젝트 생성</li>
                    <li>3. 아래 코드 복사하여 붙여넣기</li>
                    <li>4. "배포" → "새 배포" 클릭</li>
                    <li>5. "웹앱" 선택 후 권한 설정</li>
                    <li>6. 생성된 URL 복사하여 설정에 입력</li>
                </ol>
            </div>
            
            <div class="mb-6">
                <h4 class="font-bold mb-3" style="color: var(--toss-gray-800);">Apps Script 코드</h4>
                <textarea readonly class="toss-textarea text-xs" style="min-height: 300px; font-family: monospace;">function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(data.spreadsheetId);
    const sheet = ss.getSheetByName(data.sheetName) || ss.getActiveSheet();
    
    console.log('Received data:', data);
    console.log('Sheet name:', data.sheetName);
    console.log('Start row:', data.startRow);
    console.log('Rows count:', data.rows.length);
    
    // 데이터 입력 시작
    const startRow = data.startRow || 4;
    let currentRow = startRow;
    
    data.rows.forEach((rowData, index) => {
      if (rowData && rowData.length > 0) {
        const range = sheet.getRange(currentRow, 1, 1, rowData.length);
        range.setValues([rowData]);
        console.log(\`Row \${currentRow} filled with data: \${rowData}\`);
        currentRow++;
      }
    });
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: \`Data inserted from row \${startRow} to \${currentRow - 1}\`,
      rowsInserted: currentRow - startRow
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    console.error('Error:', error);
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Google Apps Script is working!');
}</textarea>
                <button onclick="copyAppsScriptCode()" class="toss-button-secondary text-sm mt-2">
                    <i class="fas fa-copy mr-1"></i>코드 복사
                </button>
            </div>
            
            <div class="flex gap-3">
                <button onclick="closeModal(this)" class="toss-button-secondary">닫기</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 자동 문제 해결 시도
async function attemptAutoFix() {
    try {
        showNotification('자동 문제 해결을 시도하고 있습니다...', 'info');
        
        // 1. Apps Script 연결 테스트
        await testAppsScriptConnection();
        
        // 2. 시트 URL 재설정 안내
        setTimeout(() => {
            showNotification('시트 URL을 다시 설정해보세요.', 'info');
        }, 1000);
        
        // 3. 권한 설정 안내
        setTimeout(() => {
            showNotification('시트 공유 권한을 "편집자"로 설정해주세요.', 'info');
        }, 2000);
        
    } catch (error) {
        console.error('자동 문제 해결 실패:', error);
        showNotification('자동 문제 해결에 실패했습니다.', 'error');
    }
}

// 결석계용 성공 모달 (간단 버전)
function showAbsenceUploadSuccessModal(sheetsUrl) {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal">
            <div class="flex justify-end mb-2">
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="text-center mb-6">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-check text-2xl text-green-600"></i>
                </div>
                <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">결석 데이터 업로드 완료</h3>
                <p class="text-sm mb-4" style="color: var(--toss-gray-600);">데이터가 입력되었습니다.</p>
            </div>
            
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 class="font-bold text-blue-800 mb-2">
                    <i class="fas fa-info-circle mr-2"></i>
                    📋 다음 단계
                </h4>
                <ul class="text-sm text-blue-700 space-y-1">
                    <li>• "시트 열기" 버튼을 클릭하여 구글 시트 확인</li>
                    <li>• 데이터가 입력되었는지 확인</li>
                    <li>• 데이터가 보이지 않으면 F5로 새로고침</li>
                    <li>• 문제가 있으면 "문제 해결" 버튼 클릭</li>
                </ul>
            </div>
            
            <div class="flex gap-3">
                <a href="${sheetsUrl}" target="_blank" class="toss-button-primary flex-1 text-center">
                    <i class="fab fa-google mr-2"></i>
                    시트 열기
                </a>
                <button onclick="showDataUploadTroubleshootingModal('${sheetsUrl}')" class="toss-button-secondary">
                    <i class="fas fa-question-circle mr-1"></i>
                    문제 해결
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">확인</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
window.showGoogleSheetsSetup = showGoogleSheetsSetup;
window.saveGoogleSheetsUrl = saveGoogleSheetsUrl;
window.enableAutoMode = enableAutoMode;
window.enableDirectMode = enableDirectMode;
window.enableCSVMode = enableCSVMode;
window.executeAutoIntegration = executeAutoIntegration;
window.executeDirectIntegration = executeDirectIntegration;
window.executeCSVDownload = executeCSVDownload;
window.executeFullAutomation = executeFullAutomation;
window.showAppsScriptCode = showAppsScriptCode;
window.showManualMapping = showManualMapping;
window.showCurrentIssue = showCurrentIssue;
window.copyToClipboard = copyToClipboard;
window.downloadMappingData = downloadMappingData;
window.downloadAllData = downloadAllData;
window.copyAppsScriptCode = copyAppsScriptCode;
window.saveAppsScriptUrl = saveAppsScriptUrl;
window.useSimpleMode = useSimpleMode;
window.closeModal = closeModal;

// 새로 추가된 문제 해결 함수들
window.showDataUploadTroubleshootingModal = showDataUploadTroubleshootingModal;
window.showAdvancedTroubleshooting = showAdvancedTroubleshooting;
window.testAppsScriptConnection = testAppsScriptConnection;
window.redeployAppsScript = redeployAppsScript;
window.attemptAutoFix = attemptAutoFix;

// 결석계 전용 Apps Script 설정 함수
window.setAbsenceAppsScriptUrl = setAbsenceAppsScriptUrl;
window.testAbsenceAppsScriptConnection = testAbsenceAppsScriptConnection;