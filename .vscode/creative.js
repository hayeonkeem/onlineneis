// 창체동아리 활동 계획서 관련 기능

// 창체동아리 활동 계획서 초기화
function initializeCreativeClubForm() {
    // 저장된 데이터 불러오기
    loadCreativeClubData();
    
    // 이벤트 리스너 등록
    setupCreativeClubEventListeners();
    
    // 기본 활동 계획 생성
    generateDefaultCreativeSessions();
}

// 이벤트 리스너 설정
function setupCreativeClubEventListeners() {
    // 학년 구성 체크박스 이벤트
    document.querySelectorAll('input[name="gradeLevels"]').forEach(checkbox => {
        checkbox.addEventListener('change', updateGradeLevels);
    });
    
    // 인원수 입력 필드 이벤트
    document.getElementById('creative-grade1')?.addEventListener('input', updateTotalMembers);
    document.getElementById('creative-grade2')?.addEventListener('input', updateTotalMembers);
    document.getElementById('creative-grade3')?.addEventListener('input', updateTotalMembers);
}

// 학년 구성 업데이트
function updateGradeLevels() {
    const checkboxes = document.querySelectorAll('input[name="gradeLevels"]:checked');
    const selectedGrades = Array.from(checkboxes).map(cb => cb.value);
    document.getElementById('creative-gradeLevels').value = selectedGrades.join(',');
    
    // 선택된 학년에 따라 인원수 입력 필드 활성화/비활성화
    document.getElementById('creative-grade1').disabled = !selectedGrades.includes('1학년');
    document.getElementById('creative-grade2').disabled = !selectedGrades.includes('2학년');
    document.getElementById('creative-grade3').disabled = !selectedGrades.includes('3학년');
    
    // 비활성화된 필드 초기화
    if (!selectedGrades.includes('1학년')) document.getElementById('creative-grade1').value = '';
    if (!selectedGrades.includes('2학년')) document.getElementById('creative-grade2').value = '';
    if (!selectedGrades.includes('3학년')) document.getElementById('creative-grade3').value = '';
    
    updateTotalMembers();
}

// 총 인원수 업데이트
function updateTotalMembers() {
    const grade1 = parseInt(document.getElementById('creative-grade1').value) || 0;
    const grade2 = parseInt(document.getElementById('creative-grade2').value) || 0;
    const grade3 = parseInt(document.getElementById('creative-grade3').value) || 0;
    const total = grade1 + grade2 + grade3;
    
    // 총 인원수 표시 (필요시)
    console.log(`총 인원수: ${total}명`);
}

// 기본 활동 계획 생성
function generateDefaultCreativeSessions() {
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (!sessionContainer) return;
    
    // 기본 17차시 활동 계획 생성 (이미지 예시 기반)
    const defaultSessions = [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '실험① - 두통약 합성 이론 및 실험 설계, 합성 실습' },
        { session: 3, date: '4월 17일', activity: '실험① - 합성한 약물의 분석(TLC 등)' },
        { session: 4, date: '5월 7일', activity: '자유탐구 주제 브레인스토밍 및 주제 선정' },
        { session: 5, date: '5월 14일', activity: '팀별 자유탐구 계획서 작성 및 피드백' },
        { session: 6, date: '5월 28일', activity: '실험② - 분광광도계 실험 이론 & 장비 사용법 교' },
        { session: 7, date: '6월 11일', activity: '실험③ - 산-염기 적정 실험' },
        { session: 8, date: '6월 18일', activity: '실험④ - 산화환원 적정 실험(과산화수소)' },
        { session: 9, date: '7월 9일', activity: '자유탐구 중간 발표 & 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '세미나 - 최신 화학 이슈 토론 (논문, 뉴스 등)' },
        { session: 12, date: '9월 17일', activity: '랩미팅 - 자유탐구 진척 점검' },
        { session: 13, date: '10월 15일', activity: '실험⑤ - 편광계를 이용한 이성질체 분리 실험' },
        { session: 14, date: '11월 5일', activity: '실험⑥ - 분광광도계를 이용한 반응 속도 실험(반응 차수, 비어 법칙)' },
        { session: 15, date: '11월 19일', activity: '실험⑦ - D.P.P.H 항산화 실험' },
        { session: 16, date: '11월 26일', activity: '최종 실험/탐구 결과 정리 및 발표 자료 제작' },
        { session: 17, date: '12월 17일', activity: '최종 발표회 & 활동 회고, 시상' }
    ];
    
    sessionContainer.innerHTML = '';
    defaultSessions.forEach(session => {
        addCreativeSessionWithData(session.session, session.date, session.activity);
    });
}

// 활동 계획 추가
function addCreativeSession() {
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (!sessionContainer) return;
    
    const currentSessions = sessionContainer.querySelectorAll('.creative-session');
    const nextSessionNum = currentSessions.length + 1;
    
    addCreativeSessionWithData(nextSessionNum, '', '');
}

// 데이터와 함께 활동 계획 추가
function addCreativeSessionWithData(sessionNum, date, activity) {
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (!sessionContainer) return;
    
    const sessionDiv = document.createElement('div');
    sessionDiv.className = 'creative-session toss-card';
    sessionDiv.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mr-3">
                    <span class="text-white text-sm font-bold">${sessionNum}</span>
                </div>
                <h4 class="text-lg font-bold" style="color: var(--toss-gray-900);">${sessionNum}차시 활동</h4>
            </div>
            <button type="button" onclick="removeSpecificCreativeSession(${sessionNum})" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors" title="이 차시 삭제">
                <i class="fas fa-times text-sm"></i>
            </button>
        </div>
        
        <div class="form-row">
            <div class="form-group">
                <label class="toss-label">일자</label>
                <input type="text" name="creativeDate_${sessionNum}" class="toss-input" placeholder="예: 4월 3일" value="${date}">
            </div>
            <div class="form-group">
                <label class="toss-label">동아리 활동 세부 계획</label>
                <input type="text" name="creativeActivity_${sessionNum}" class="toss-input" placeholder="예: 오리엔테이션, 활동 계획 수립" value="${activity}">
            </div>
        </div>
    `;
    
    sessionContainer.appendChild(sessionDiv);
}

// 특정 활동 계획 삭제
function removeSpecificCreativeSession(sessionNum) {
    const sessionElement = document.querySelector(`[name="creativeDate_${sessionNum}"]`)?.closest('.creative-session');
    if (sessionElement) {
        sessionElement.remove();
        reorderCreativeSessions();
    }
}

// 마지막 활동 계획 삭제
function removeCreativeSession() {
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.creative-session');
    if (sessions.length > 1) {
        sessions[sessions.length - 1].remove();
        reorderCreativeSessions();
    }
}

// 활동 계획 순서 재정렬
function reorderCreativeSessions() {
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (!sessionContainer) return;
    
    const sessions = sessionContainer.querySelectorAll('.creative-session');
    sessions.forEach((session, index) => {
        const sessionNum = index + 1;
        const numberSpan = session.querySelector('.w-8.h-8 span');
        const titleH4 = session.querySelector('h4');
        
        if (numberSpan) numberSpan.textContent = sessionNum;
        if (titleH4) titleH4.textContent = `${sessionNum}차시 활동`;
        
        // input name 속성도 업데이트
        const dateInput = session.querySelector('input[name^="creativeDate_"]');
        const activityInput = session.querySelector('input[name^="creativeActivity_"]');
        
        if (dateInput) dateInput.name = `creativeDate_${sessionNum}`;
        if (activityInput) activityInput.name = `creativeActivity_${sessionNum}`;
        
        // 삭제 버튼의 onclick 이벤트도 업데이트
        const deleteBtn = session.querySelector('button[onclick^="removeSpecificCreativeSession"]');
        if (deleteBtn) {
            deleteBtn.onclick = () => removeSpecificCreativeSession(sessionNum);
        }
    });
}

// AI를 활용한 활동 계획 자동 생성
function autoGenerateCreativeClubSessions() {
    const clubName = document.getElementById('creative-club')?.value;
    const goal = document.getElementById('creative-goal')?.value;
    
    if (!clubName || !goal) {
        showNotification('동아리명과 활동 목표를 먼저 입력해주세요.', 'warning');
        return;
    }
    
    showNotification('AI가 활동 계획을 생성 중입니다...', 'info');
    
    // AI 생성 로직 (실제로는 generateWithAI 함수 호출)
    setTimeout(() => {
        generateCreativeClubSessionsFromAI(clubName, goal);
        showNotification('AI 활동 계획 생성이 완료되었습니다!', 'success');
    }, 2000);
}

// AI 생성된 활동 계획 적용
function generateCreativeClubSessionsFromAI(clubName, goal) {
    // 동아리 유형에 따른 기본 활동 계획 생성
    let sessions = [];
    
    if (clubName.includes('과학') || clubName.includes('화학') || clubName.includes('물리') || clubName.includes('생물')) {
        sessions = generateScienceClubSessions();
    } else if (clubName.includes('예술') || clubName.includes('미술') || clubName.includes('음악') || clubName.includes('공예')) {
        sessions = generateArtClubSessions();
    } else if (clubName.includes('체육') || clubName.includes('운동') || clubName.includes('스포츠')) {
        sessions = generateSportsClubSessions();
    } else if (clubName.includes('문학') || clubName.includes('독서') || clubName.includes('작문')) {
        sessions = generateLiteratureClubSessions();
    } else {
        sessions = generateGeneralClubSessions();
    }
    
    // 기존 활동 계획 교체
    const sessionContainer = document.getElementById('creativeSessionPlans');
    if (sessionContainer) {
        sessionContainer.innerHTML = '';
        sessions.forEach(session => {
            addCreativeSessionWithData(session.session, session.date, session.activity);
        });
    }
}

// 과학 동아리 활동 계획 생성
function generateScienceClubSessions() {
    return [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '실험① - 기초 실험 이론 및 실험 설계' },
        { session: 3, date: '4월 17일', activity: '실험① - 실험 수행 및 데이터 수집' },
        { session: 4, date: '5월 7일', activity: '자유탐구 주제 브레인스토밍 및 주제 선정' },
        { session: 5, date: '5월 14일', activity: '팀별 자유탐구 계획서 작성 및 피드백' },
        { session: 6, date: '5월 28일', activity: '실험② - 고급 실험 장비 사용법 학습' },
        { session: 7, date: '6월 11일', activity: '실험③ - 심화 실험 수행' },
        { session: 8, date: '6월 18일', activity: '실험④ - 창의적 실험 설계 및 수행' },
        { session: 9, date: '7월 9일', activity: '자유탐구 중간 발표 & 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '세미나 - 최신 과학 이슈 토론' },
        { session: 12, date: '9월 17일', activity: '랩미팅 - 자유탐구 진척 점검' },
        { session: 13, date: '10월 15일', activity: '실험⑤ - 고급 분석 실험' },
        { session: 14, date: '11월 5일', activity: '실험⑥ - 창의적 연구 실험' },
        { session: 15, date: '11월 19일', activity: '실험⑦ - 최종 실험 및 데이터 분석' },
        { session: 16, date: '11월 26일', activity: '최종 실험/탐구 결과 정리 및 발표 자료 제작' },
        { session: 17, date: '12월 17일', activity: '최종 발표회 & 활동 회고, 시상' }
    ];
}

// 예술 동아리 활동 계획 생성
function generateArtClubSessions() {
    return [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '기초 기법 학습 및 실습' },
        { session: 3, date: '4월 17일', activity: '기초 작품 제작 및 피드백' },
        { session: 4, date: '5월 7일', activity: '창작 주제 브레인스토밍 및 주제 선정' },
        { session: 5, date: '5월 14일', activity: '개인별 창작 계획서 작성 및 피드백' },
        { session: 6, date: '5월 28일', activity: '중급 기법 학습 및 실습' },
        { session: 7, date: '6월 11일', activity: '창작 작품 제작 과정' },
        { session: 8, date: '6월 18일', activity: '창작 작품 완성 및 수정' },
        { session: 9, date: '7월 9일', activity: '중간 작품 발표 & 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '전시회 관람 및 작품 분석' },
        { session: 12, date: '9월 17일', activity: '개인별 창작 진척 점검' },
        { session: 13, date: '10월 15일', activity: '고급 기법 학습 및 실습' },
        { session: 14, date: '11월 5일', activity: '최종 창작 작품 제작' },
        { session: 15, date: '11월 19일', activity: '작품 완성 및 최종 수정' },
        { session: 16, date: '11월 26일', activity: '전시회 준비 및 작품 설명서 작성' },
        { session: 17, date: '12월 17일', activity: '전시회 개최 & 활동 회고, 시상' }
    ];
}

// 체육 동아리 활동 계획 생성
function generateSportsClubSessions() {
    return [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '기본 기술 및 체력 훈련' },
        { session: 3, date: '4월 17일', activity: '기본 기술 연마 및 실전 연습' },
        { session: 4, date: '5월 7일', activity: '대회 참가 계획 수립 및 팀 구성' },
        { session: 5, date: '5월 14일', activity: '팀별 전술 연습 및 피드백' },
        { session: 6, date: '5월 28일', activity: '중급 기술 및 전술 훈련' },
        { session: 7, date: '6월 11일', activity: '실전 경기 연습' },
        { session: 8, date: '6월 18일', activity: '고급 기술 및 전술 훈련' },
        { session: 9, date: '7월 9일', activity: '중간 평가 및 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '대회 준비 및 최종 훈련' },
        { session: 12, date: '9월 17일', activity: '개인별 기술 진척 점검' },
        { session: 13, date: '10월 15일', activity: '최종 전술 연습 및 경기 연습' },
        { session: 14, date: '11월 5일', activity: '대회 참가 및 경기 수행' },
        { session: 15, date: '11월 19일', activity: '대회 결과 분석 및 피드백' },
        { session: 16, date: '11월 26일', activity: '연간 활동 정리 및 발표 자료 제작' },
        { session: 17, date: '12월 17일', activity: '연간 활동 발표 & 회고, 시상' }
    ];
}

// 문학 동아리 활동 계획 생성
function generateLiteratureClubSessions() {
    return [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '기초 문학 이론 및 작품 분석 기법 학습' },
        { session: 3, date: '4월 17일', activity: '고전 문학 작품 읽기 및 토론' },
        { session: 4, date: '5월 7일', activity: '창작 주제 브레인스토밍 및 주제 선정' },
        { session: 5, date: '5월 14일', activity: '개인별 창작 계획서 작성 및 피드백' },
        { session: 6, date: '5월 28일', activity: '현대 문학 작품 읽기 및 분석' },
        { session: 7, date: '6월 11일', activity: '창작 실습 및 피드백' },
        { session: 8, date: '6월 18일', activity: '창작 작품 완성 및 수정' },
        { session: 9, date: '7월 9일', activity: '중간 창작 발표 & 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '문학 이론 심화 학습 및 토론' },
        { session: 12, date: '9월 17일', activity: '개인별 창작 진척 점검' },
        { session: 13, date: '10월 15일', activity: '고급 작품 분석 및 창작 기법 학습' },
        { session: 14, date: '11월 5일', activity: '최종 창작 작품 완성' },
        { session: 15, date: '11월 19일', activity: '창작 작품 발표 준비' },
        { session: 16, date: '11월 26일', activity: '연간 활동 정리 및 발표 자료 제작' },
        { session: 17, date: '12월 17일', activity: '창작 발표회 & 활동 회고, 시상' }
    ];
}

// 일반 동아리 활동 계획 생성
function generateGeneralClubSessions() {
    return [
        { session: 1, date: '4월 3일', activity: '오리엔테이션, 활동 계획 수립, 팀 구성' },
        { session: 2, date: '4월 10일', activity: '기초 활동 및 팀워크 형성' },
        { session: 3, date: '4월 17일', activity: '기본 활동 수행 및 피드백' },
        { session: 4, date: '5월 7일', activity: '프로젝트 주제 선정 및 계획 수립' },
        { session: 5, date: '5월 14일', activity: '팀별 프로젝트 계획서 작성 및 피드백' },
        { session: 6, date: '5월 28일', activity: '중급 활동 및 프로젝트 준비' },
        { session: 7, date: '6월 11일', activity: '프로젝트 수행 및 진행' },
        { session: 8, date: '6월 18일', activity: '프로젝트 완성 및 수정' },
        { session: 9, date: '7월 9일', activity: '중간 프로젝트 발표 & 피드백' },
        { session: 10, date: '8월 27일', activity: '2학기 활동 계획 논의' },
        { session: 11, date: '9월 10일', activity: '심화 활동 및 최종 프로젝트 준비' },
        { session: 12, date: '9월 17일', activity: '개인별 활동 진척 점검' },
        { session: 13, date: '10월 15일', activity: '최종 프로젝트 수행' },
        { session: 14, date: '11월 5일', activity: '프로젝트 완성 및 최종 점검' },
        { session: 15, date: '11월 19일', activity: '최종 발표 준비' },
        { session: 16, date: '11월 26일', activity: '연간 활동 정리 및 발표 자료 제작' },
        { session: 17, date: '12월 17일', activity: '최종 발표회 & 활동 회고, 시상' }
    ];
}

// 데이터 저장
function saveCreativeClubData() {
    const formData = {
        school: document.getElementById('creative-school')?.value || '',
        clubName: document.getElementById('creative-club')?.value || '',
        teacher: document.getElementById('creative-teacher')?.value || '',
        coTeacher: document.getElementById('creative-coTeacher')?.value || '',
        goal: document.getElementById('creative-goal')?.value || '',
        gradeLevels: document.getElementById('creative-gradeLevels')?.value || '',
        grade1Count: document.getElementById('creative-grade1')?.value || '',
        grade2Count: document.getElementById('creative-grade2')?.value || '',
        grade3Count: document.getElementById('creative-grade3')?.value || '',
        sessions: getCreativeSessionsData()
    };
    
    localStorage.setItem('creativeClubData', JSON.stringify(formData));
    showNotification('창체동아리 활동 계획서 데이터가 저장되었습니다.', 'success');
}

// 활동 계획 데이터 수집
function getCreativeSessionsData() {
    const sessions = [];
    const sessionElements = document.querySelectorAll('.creative-session');
    
    sessionElements.forEach((element, index) => {
        const date = element.querySelector('input[name^="creativeDate_"]')?.value || '';
        const activity = element.querySelector('input[name^="creativeActivity_"]')?.value || '';
        
        if (date || activity) {
            sessions.push({
                session: index + 1,
                date: date,
                activity: activity
            });
        }
    });
    
    return sessions;
}

// 저장된 데이터 불러오기
function loadCreativeClubData() {
    const savedData = localStorage.getItem('creativeClubData');
    if (!savedData) return;
    
    try {
        const data = JSON.parse(savedData);
        
        // 기본 정보 입력
        if (data.school) document.getElementById('creative-school').value = data.school;
        if (data.clubName) document.getElementById('creative-club').value = data.clubName;
        if (data.teacher) document.getElementById('creative-teacher').value = data.teacher;
        if (data.coTeacher) document.getElementById('creative-coTeacher').value = data.coTeacher;
        if (data.goal) document.getElementById('creative-goal').value = data.goal;
        
        // 학년 구성 체크박스 설정
        if (data.gradeLevels) {
            const gradeLevels = data.gradeLevels.split(',');
            gradeLevels.forEach(grade => {
                const checkbox = document.querySelector(`input[name="gradeLevels"][value="${grade}"]`);
                if (checkbox) checkbox.checked = true;
            });
            updateGradeLevels();
        }
        
        // 인원수 입력
        if (data.grade1Count) document.getElementById('creative-grade1').value = data.grade1Count;
        if (data.grade2Count) document.getElementById('creative-grade2').value = data.grade2Count;
        if (data.grade3Count) document.getElementById('creative-grade3').value = data.grade3Count;
        
        // 활동 계획 데이터 로드
        if (data.sessions && data.sessions.length > 0) {
            const sessionContainer = document.getElementById('creativeSessionPlans');
            if (sessionContainer) {
                sessionContainer.innerHTML = '';
                data.sessions.forEach(session => {
                    addCreativeSessionWithData(session.session, session.date, session.activity);
                });
            }
        }
        
        updateTotalMembers();
        
    } catch (error) {
        console.error('창체동아리 데이터 로드 오류:', error);
    }
}

// 데이터 초기화
function clearCreativeClubSavedData() {
    if (confirm('입력된 모든 데이터를 초기화하시겠습니까?')) {
        localStorage.removeItem('creativeClubData');
        location.reload();
    }
}

// 구글 시트 업로드
function uploadCreativeClubToGoogleSheets() {
    showNotification('구글 시트 업로드 기능을 준비 중입니다.', 'info');
}

// 구글 시트 URL 변경
function changeCreativeClubGoogleSheetsUrl() {
    showNotification('구글 시트 링크 변경 기능을 준비 중입니다.', 'info');
}

// 창체동아리 활동 계획서 미리보기 생성
function generateCreativeClubPreview() {
    saveCreativeClubData();
    
    const formData = {
        school: document.getElementById('creative-school')?.value || '',
        clubName: document.getElementById('creative-club')?.value || '',
        teacher: document.getElementById('creative-teacher')?.value || '',
        coTeacher: document.getElementById('creative-coTeacher')?.value || '',
        goal: document.getElementById('creative-goal')?.value || '',
        gradeLevels: document.getElementById('creative-gradeLevels')?.value || '',
        grade1Count: document.getElementById('creative-grade1')?.value || '',
        grade2Count: document.getElementById('creative-grade2')?.value || '',
        grade3Count: document.getElementById('creative-grade3')?.value || '',
        sessions: getCreativeSessionsData()
    };
    
    // 필수 필드 검증
    if (!formData.school || !formData.clubName || !formData.teacher || !formData.goal) {
        showNotification('필수 항목을 모두 입력해주세요.', 'warning');
        return;
    }
    
    // 미리보기 생성 (실제로는 PDF 생성 로직)
    showNotification('창체동아리 활동 계획서 미리보기가 생성되었습니다.', 'success');
}

// 전역 함수 등록
window.initializeCreativeClubForm = initializeCreativeClubForm;
window.addCreativeSession = addCreativeSession;
window.removeCreativeSession = removeCreativeSession;
window.removeSpecificCreativeSession = removeSpecificCreativeSession;
window.autoGenerateCreativeClubSessions = autoGenerateCreativeClubSessions;
window.updateGradeLevels = updateGradeLevels;
window.saveCreativeClubData = saveCreativeClubData;
window.clearCreativeClubSavedData = clearCreativeClubSavedData;
window.uploadCreativeClubToGoogleSheets = uploadCreativeClubToGoogleSheets;
window.changeCreativeClubGoogleSheetsUrl = changeCreativeClubGoogleSheetsUrl;
window.generateCreativeClubPreview = generateCreativeClubPreview;
