// 간소화된 대시보드 시스템

// 선생님 시간표 데이터 (실제 데이터)
const teacherSchedules = {
    '김하연': {
        name: '김하연',
        extension: '001',
        schedule: {
            '월': {
                '1': { subject: '영독', room: '301' },
                '2': null,
                '3': { subject: '영미', room: '309' },
                '4': { subject: '영독', room: '303' },
                '5': { subject: '영독', room: '304' },
                '6': null,
                '7': null
            },
            '화': {
                '1': null,
                '2': null,
                '3': { subject: '영독', room: '301' },
                '4': null,
                '5': null,
                '6': { subject: '영미', room: '307' },
                '7': { subject: '동아리', room: '304' }
            },
            '수': {
                '1': { subject: '영독', room: '303' },
                '2': null,
                '3': null,
                '4': null,
                '5': null,
                '6': { subject: '동아리', room: '304' },
                '7': { subject: '동아리', room: '304' }
            },
            '목': {
                '1': { subject: '영미', room: '307' },
                '2': null,
                '3': { subject: '영독', room: '304' },
                '4': null,
                '5': { subject: '영미', room: '309' },
                '6': { subject: '영독', room: '303' },
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '304' },
                '2': null,
                '3': { subject: '영미', room: '309' },
                '4': { subject: '영미', room: '307' },
                '5': { subject: '영독', room: '304' },
                '6': null,
                '7': { subject: '영독', room: '301' }
            }
        }
    },
    '송하영': {
        name: '송하영',
        extension: '002',
        schedule: {
            '월': {
                '1': { subject: '독서', room: '207' },
                '2': { subject: '독서', room: '204' },
                '3': null,
                '4': { subject: '독서', room: '208' },
                '5': null,
                '6': { subject: '독서', room: '205' },
                '7': null
            },
            '화': {
                '1': null,
                '2': null,
                '3': { subject: '독서', room: '203' },
                '4': null,
                '5': { subject: '독서', room: '202' },
                '6': null,
                '7': null
            },
            '수': {
                '1': { subject: '독서', room: '206' },
                '2': { subject: '독서', room: '204' },
                '3': null,
                '4': null,
                '5': null,
                '6': { subject: '동아리', room: '206' },
                '7': { subject: '동아리', room: '206' }
            },
            '목': {
                '1': null,
                '2': { subject: '독서', room: '201' },
                '3': { subject: '독서', room: '205' },
                '4': null,
                '5': null,
                '6': { subject: '독서', room: '207' },
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '206' },
                '2': { subject: '독서', room: '203' },
                '3': { subject: '독서', room: '202' },
                '4': null,
                '5': { subject: '독서', room: '201' },
                '6': { subject: '독서', room: '208' },
                '7': { subject: '독서', room: '206' }
            }
        }
    },
    '김지우': {
        name: '김지우',
        extension: '003',
        schedule: {
            '월': {
                '1': { subject: '공수', room: '105' },
                '2': { subject: '공수', room: '104' },
                '3': null,
                '4': { subject: '공수', room: '106' },
                '5': { subject: '기하', room: '303' },
                '6': null,
                '7': null
            },
            '화': {
                '1': null,
                '2': { subject: '공수', room: '105' },
                '3': null,
                '4': null,
                '5': { subject: '공수', room: '104' },
                '6': { subject: '공수', room: '106' },
                '7': null
            },
            '수': {
                '1': null,
                '2': null,
                '3': null,
                '4': { subject: '공수', room: '105' },
                '5': null,
                '6': null,
                '7': null
            },
            '목': {
                '1': null,
                '2': null,
                '3': { subject: '기하', room: '303' },
                '4': { subject: '공수', room: '106' },
                '5': { subject: '공수', room: '104' },
                '6': null,
                '7': null
            },
            '금': {
                '1': null,
                '2': null,
                '3': { subject: '공수', room: '106' },
                '4': { subject: '공수', room: '105' },
                '5': { subject: '기하', room: '303' },
                '6': { subject: '공수', room: '104' },
                '7': null
            }
        }
    },
    '김채원': {
        name: '김채원',
        extension: '004',
        schedule: {
            '월': {
                '1': { subject: '공수', room: '105' },
                '2': { subject: '공수', room: '104' },
                '3': null,
                '4': { subject: '공수', room: '106' },
                '5': { subject: '기하', room: '303' },
                '6': null,
                '7': null
            },
            '화': {
                '1': null,
                '2': { subject: '공수', room: '105' },
                '3': null,
                '4': null,
                '5': { subject: '공수', room: '104' },
                '6': { subject: '공수', room: '106' },
                '7': null
            },
            '수': {
                '1': null,
                '2': null,
                '3': null,
                '4': { subject: '공수', room: '105' },
                '5': null,
                '6': null,
                '7': null
            },
            '목': {
                '1': null,
                '2': null,
                '3': { subject: '기하', room: '303' },
                '4': { subject: '공수', room: '106' },
                '5': { subject: '공수', room: '104' },
                '6': null,
                '7': null
            },
            '금': {
                '1': null,
                '2': null,
                '3': { subject: '공수', room: '106' },
                '4': { subject: '공수', room: '105' },
                '5': { subject: '기하', room: '303' },
                '6': { subject: '공수', room: '104' },
                '7': null
            }
        }
    }
};

// 현재 시간과 교시 계산
function getCurrentPeriod() {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour * 60 + minute;
    
    // 교시별 시간 (분)
    const periods = {
        '1': { start: 8 * 60 + 40, end: 9 * 60 + 30 },
        '2': { start: 9 * 60 + 40, end: 10 * 60 + 30 },
        '3': { start: 10 * 60 + 40, end: 11 * 60 + 30 },
        '4': { start: 11 * 60 + 40, end: 12 * 60 + 30 },
        '5': { start: 13 * 60 + 30, end: 14 * 60 + 20 },
        '6': { start: 14 * 60 + 40, end: 15 * 60 + 30 },
        '7': { start: 15 * 60 + 40, end: 17 * 60 + 30 }
    };
    
    for (const [period, time] of Object.entries(periods)) {
        if (currentTime >= time.start && currentTime <= time.end) {
            return period;
        }
    }
    
    return null; // 수업 시간이 아님
}

// 현재 요일 가져오기
function getCurrentDay() {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return days[new Date().getDay()];
}

// 현재 시간 포맷팅
function formatCurrentTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const date = String(now.getDate()).padStart(2, '0');
    const day = ['일', '월', '화', '수', '목', '금', '토'][now.getDay()];
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}년 ${month}월 ${date}일 (${day}) ${hours}:${minutes}:${seconds}`;
}

// 선생님 검색
function searchTeacher() {
    const searchInput = document.getElementById('teacherSearch').value.trim();
    if (!searchInput) {
        showNotification('교사명 또는 내선번호를 입력해주세요.', 'warning');
        return;
    }
    
    // 교사명으로 검색
    let teacher = teacherSchedules[searchInput];
    
    // 내선번호로 검색
    if (!teacher) {
        for (const [name, data] of Object.entries(teacherSchedules)) {
            if (data.extension === searchInput) {
                teacher = data;
                break;
            }
        }
    }
    
    if (teacher) {
        showTeacherSchedule(teacher);
    } else {
        showNotification('해당 교사를 찾을 수 없습니다.', 'error');
    }
}

// 선생님 시간표 표시
function showTeacherSchedule(teacher) {
    const currentDay = getCurrentDay();
    const currentPeriod = getCurrentPeriod();
    
    const scheduleHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-calendar-alt mr-3" style="color: var(--toss-primary);"></i>
                            ${teacher.name} 선생님 시간표
                        </h2>
                        <p class="toss-card-subtitle">내선번호: ${teacher.extension}</p>
                    </div>
                    <button onclick="goHome()" class="toss-button-secondary">
                        <i class="fas fa-arrow-left mr-2"></i>홈으로
                    </button>
                </div>
            </div>
            
            <!-- 현재 시간 표시 -->
            <div class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <div class="text-center">
                    <div class="text-lg font-semibold text-blue-800 mb-2">
                        <i class="fas fa-clock mr-2"></i>현재 시간
                    </div>
                    <div class="text-2xl font-bold text-blue-900" id="currentTimeDisplay">
                        ${formatCurrentTime()}
                    </div>
                    ${currentPeriod ? `
                        <div class="mt-2 text-sm text-blue-700">
                            현재 ${currentPeriod}교시 수업 중입니다
                        </div>
                    ` : `
                        <div class="mt-2 text-sm text-blue-700">
                            현재 수업 시간이 아닙니다
                        </div>
                    `}
                </div>
            </div>
            
            <!-- 시간표 -->
            <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-200 rounded-xl timetable-table" style="table-layout: fixed; width: 100%;">
                    <thead>
                        <tr class="bg-green-600 text-white">
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 20%;">교시\요일</th>
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 16%;">월</th>
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 16%;">화</th>
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 16%;">수</th>
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 16%;">목</th>
                            <th class="px-4 py-3 text-center border border-gray-200" style="width: 16%;">금</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${['1', '2', '3', '4', '5', '6', '7'].map(period => `
                            <tr>
                                <td class="px-4 py-3 text-center border border-gray-200 bg-gray-50 font-medium" style="width: 20%;">
                                    ${period}교시<br>
                                    <span class="text-xs text-gray-600">
                                        ${getPeriodTime(period)}
                                    </span>
                                </td>
                                ${['월', '화', '수', '목', '금'].map(day => {
                                    const lesson = teacher.schedule[day]?.[period];
                                    const isCurrent = day === currentDay && period === currentPeriod;
                                    const isCurrentDay = day === currentDay;
                                    
                                    if (lesson && lesson.subject) {
                                        let cellClass = 'px-4 py-3 text-center border border-gray-200 bg-blue-100 border-blue-300';
                                        if (isCurrent) {
                                            cellClass = 'px-4 py-3 text-center border border-orange-400 bg-yellow-100 border-orange-300';
                                        } else if (isCurrentDay) {
                                            cellClass = 'px-4 py-3 text-center border border-gray-200 bg-green-100 border-green-300';
                                        }
                                        
                                        return `
                                            <td class="${cellClass}" style="width: 16%;">
                                                <div class="font-medium">${lesson.subject}</div>
                                                <div class="text-sm text-gray-600">${lesson.room}</div>
                                            </td>
                                        `;
                                    } else {
                                        let cellClass = 'px-4 py-3 text-center border border-gray-200';
                                        if (isCurrentDay) {
                                            cellClass = 'px-4 py-3 text-center border border-gray-200 bg-green-50';
                                        }
                                        
                                        return `<td class="${cellClass}" style="width: 16%;">-</td>`;
                                    }
                                }).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <!-- 시간표 설명 -->
            <div class="mt-6 p-4 bg-gray-50 rounded-xl">
                <div class="grid grid-cols-4 gap-4 text-sm">
                    <div class="flex items-center">
                        <div class="w-4 h-4 bg-blue-100 border-2 border-blue-300 rounded mr-2"></div>
                        <span>수업</span>
                    </div>
                    <div class="flex items-center">
                        <div class="w-4 h-4 bg-green-100 border-2 border-green-300 rounded mr-2"></div>
                        <span>오늘</span>
                    </div>
                    <div class="flex items-center">
                        <div class="w-4 h-4 bg-yellow-100 border-2 border-orange-300 rounded mr-2"></div>
                        <span>현재</span>
                    </div>
                    <div class="flex items-center">
                        <div class="w-4 h-4 bg-gray-50 border border-gray-200 rounded mr-2"></div>
                        <span>공강</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = scheduleHtml;
    
    // 현재 시간 실시간 업데이트
    startTimeUpdate();
}

// 교시별 시간 반환
function getPeriodTime(period) {
    const times = {
        '1': '08:40~09:30',
        '2': '09:40~10:30',
        '3': '10:40~11:30',
        '4': '11:40~12:30',
        '5': '13:30~14:20',
        '6': '14:40~15:30',
        '7': '15:40~17:30'
    };
    return times[period] || '';
}

// 실시간 시간 업데이트
function startTimeUpdate() {
    if (window.timeUpdateInterval) {
        clearInterval(window.timeUpdateInterval);
    }
    
    window.timeUpdateInterval = setInterval(() => {
        const timeDisplay = document.getElementById('currentTimeDisplay');
        if (timeDisplay) {
            timeDisplay.textContent = formatCurrentTime();
        } else {
            clearInterval(window.timeUpdateInterval);
        }
    }, 1000);
}

// 홈 화면 렌더링 (간소화된 버전)
function renderDashboard() {
    return `
        <div class="space-y-8">
            <!-- 환영 메시지 카드 -->
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-3xl font-bold mb-3">학교 업무 자동화 시스템</h1>
                        <p class="text-blue-100 text-xl">선생님의 업무를 더 쉽고 빠르게 만들어드립니다</p>
                    </div>
                    <div class="text-8xl opacity-20">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                </div>
            </div>

            <!-- 선생님 시간표 검색 -->
            <div class="toss-card">
                <div class="toss-card-header">
                    <h2 class="toss-card-title">
                        <i class="fas fa-search mr-3" style="color: var(--toss-primary);"></i>
                        선생님 시간표 검색
                    </h2>
                    <p class="toss-card-subtitle">교사명 또는 내선번호를 입력하세요</p>
                </div>
                
                <div class="flex gap-4 items-end">
                    <div class="flex-1">
                        <input type="text" id="teacherSearch" 
                               class="toss-input" 
                               placeholder="예: 김하연 또는 001"
                               onkeypress="if(event.key==='Enter') searchTeacher()">
                    </div>
                    <button onclick="searchTeacher()" class="toss-button-primary">
                        <i class="fas fa-search mr-2"></i>검색
                    </button>
                </div>
            </div>

            <!-- 빠른 시작 카드 (크고 시각적으로) -->
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div onclick="selectDocument('classmanage')" class="dashboard-quick-card cursor-pointer group">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <i class="fas fa-users text-blue-600 text-2xl"></i>
                        </div>
                        <i class="fas fa-arrow-right text-gray-400 group-hover:text-blue-600 transition-colors text-xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 mb-2 text-xl">우리반 관리</h3>
                    <p class="text-gray-600">학생 정보 등록 및 관리</p>
                </div>

                <div onclick="selectDocument('absence')" class="dashboard-quick-card cursor-pointer group">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                            <i class="fas fa-calendar-times text-red-600 text-2xl"></i>
                        </div>
                        <i class="fas fa-arrow-right text-gray-400 group-hover:text-red-600 transition-colors text-xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 mb-2 text-xl">결석계 관리</h3>
                    <p class="text-gray-600">누적 테이블 방식 관리</p>
                </div>

                <div onclick="selectDocument('meal')" class="dashboard-quick-card cursor-pointer group">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                            <i class="fas fa-utensils text-orange-600 text-2xl"></i>
                        </div>
                        <i class="fas fa-arrow-right text-gray-400 group-hover:text-orange-600 transition-colors text-xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 mb-2 text-xl">급식 & 학사일정</h3>
                    <p class="text-gray-600">NEIS API 실시간 조회</p>
                </div>

                <div onclick="selectDocument('afterschool')" class="dashboard-quick-card cursor-pointer group">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                            <i class="fas fa-chalkboard-teacher text-green-600 text-2xl"></i>
                        </div>
                        <i class="fas fa-arrow-right text-gray-400 group-hover:text-green-600 transition-colors text-xl"></i>
                    </div>
                    <h3 class="font-bold text-gray-900 mb-2 text-xl">방과후 계획서</h3>
                    <p class="text-gray-600">AI 자동 생성 지원</p>
                </div>
            </div>
        </div>
    `;
}

// 교사명으로 직접 검색
function searchTeacherByName(name) {
    document.getElementById('teacherSearch').value = name;
    searchTeacher();
}

// 대시보드 초기화 (간소화된 버전)
function initializeDashboard() {
    // 간단한 초기화만 수행
    console.log('대시보드 초기화 완료');
}

// 샘플 학생 데이터 생성 (매핑 문제 해결용)
function initializeSampleStudentData() {
    const existingStudents = JSON.parse(localStorage.getItem('studentList') || '[]');
    
    if (existingStudents.length === 0) {
        const sampleStudents = [
            {
                id: 1001,
                number: 1,
                name: '김가연',
                gender: '여',
                parentName: '김하연',
                parentRelation: '모',
                createdAt: new Date().toISOString()
            },
            {
                id: 1002,
                number: 2,
                name: '김나연',
                gender: '여',
                parentName: '김민수',
                parentRelation: '부',
                createdAt: new Date().toISOString()
            },
            {
                id: 1003,
                number: 3,
                name: '김다연',
                gender: '여',
                parentName: '김영희',
                parentRelation: '모',
                createdAt: new Date().toISOString()
            },
            {
                id: 1004,
                number: 4,
                name: '김라연',
                gender: '여',
                parentName: '김철수',
                parentRelation: '부',
                createdAt: new Date().toISOString()
            },
            {
                id: 1005,
                number: 5,
                name: '김마연',
                gender: '여',
                parentName: '김순이',
                parentRelation: '모',
                createdAt: new Date().toISOString()
            }
        ];
        
        localStorage.setItem('studentList', JSON.stringify(sampleStudents));
        console.log('샘플 학생 데이터 생성 완료');
    }
}

// 전역 함수로 내보내기
window.renderDashboard = renderDashboard;
window.initializeDashboard = initializeDashboard;
window.initializeSampleStudentData = initializeSampleStudentData;
window.searchTeacher = searchTeacher;
window.searchTeacherByName = searchTeacherByName;
window.goHome = function() {
    document.getElementById('documentForm').innerHTML = renderDashboard();
    initializeDashboard();
};

// 페이지 로드 시 샘플 데이터 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleStudentData();
});