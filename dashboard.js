// 간소화된 대시보드 시스템

// 선생님 시간표 데이터 (실제 데이터)
const teacherSchedules = {
    '송하영': {
        name: '송하영',
        extension: '001',
        schedule: {
            '월': {
                '1': { subject: '국어', room: '101' },
                '2': { subject: '국어', room: '102' },
                '3': null,
                '4': { subject: '국어', room: '103' },
                '5': null,
                '6': { subject: '국어', room: '104' },
                '7': null
            },
            '화': {
                '1': null,
                '2': null,
                '3': { subject: '국어', room: '101' },
                '4': null,
                '5': { subject: '국어', room: '102' },
                '6': null,
                '7': null
            },
            '수': {
                '1': { subject: '국어', room: '103' },
                '2': { subject: '국어', room: '104' },
                '3': null,
                '4': null,
                '5': null,
                '6': { subject: '동아리', room: '101' },
                '7': { subject: '동아리', room: '101' }
            },
            '목': {
                '1': null,
                '2': { subject: '국어', room: '102' },
                '3': { subject: '국어', room: '103' },
                '4': null,
                '5': null,
                '6': { subject: '국어', room: '104' },
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '101' },
                '2': { subject: '국어', room: '102' },
                '3': { subject: '국어', room: '103' },
                '4': null,
                '5': null,
                '6': null,
                '7': null
            }
        }
    },
    '백지헌': {
        name: '백지헌',
        extension: '002',
        schedule: {
            '월': {
                '1': { subject: '수학', room: '201' },
                '2': { subject: '수학', room: '202' },
                '3': null,
                '4': { subject: '수학', room: '203' },
                '5': null,
                '6': { subject: '수학', room: '204' },
                '7': null
            },
            '화': {
                '1': null,
                '2': { subject: '수학', room: '201' },
                '3': { subject: '수학', room: '202' },
                '4': null,
                '5': { subject: '수학', room: '203' },
                '6': null,
                '7': null
            },
            '수': {
                '1': { subject: '수학', room: '204' },
                '2': null,
                '3': { subject: '수학', room: '201' },
                '4': { subject: '수학', room: '202' },
                '5': null,
                '6': { subject: '동아리', room: '201' },
                '7': { subject: '동아리', room: '201' }
            },
            '목': {
                '1': null,
                '2': { subject: '수학', room: '203' },
                '3': null,
                '4': { subject: '수학', room: '204' },
                '5': { subject: '수학', room: '201' },
                '6': null,
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '201' },
                '2': { subject: '수학', room: '202' },
                '3': { subject: '수학', room: '203' },
                '4': null,
                '5': { subject: '수학', room: '204' },
                '6': null,
                '7': null
            }
        }
    },
    '이나경': {
        name: '이나경',
        extension: '003',
        schedule: {
            '월': {
                '1': { subject: '영어', room: '301' },
                '2': null,
                '3': { subject: '영어', room: '302' },
                '4': { subject: '영어', room: '303' },
                '5': null,
                '6': { subject: '영어', room: '304' },
                '7': null
            },
            '화': {
                '1': { subject: '영어', room: '301' },
                '2': { subject: '영어', room: '302' },
                '3': null,
                '4': null,
                '5': { subject: '영어', room: '303' },
                '6': null,
                '7': null
            },
            '수': {
                '1': null,
                '2': { subject: '영어', room: '304' },
                '3': { subject: '영어', room: '301' },
                '4': null,
                '5': { subject: '영어', room: '302' },
                '6': { subject: '동아리', room: '301' },
                '7': { subject: '동아리', room: '301' }
            },
            '목': {
                '1': { subject: '영어', room: '303' },
                '2': null,
                '3': { subject: '영어', room: '304' },
                '4': { subject: '영어', room: '301' },
                '5': null,
                '6': null,
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '301' },
                '2': null,
                '3': { subject: '영어', room: '302' },
                '4': { subject: '영어', room: '303' },
                '5': { subject: '영어', room: '304' },
                '6': null,
                '7': null
            }
        }
    },
    '박지원': {
        name: '박지원',
        extension: '004',
        schedule: {
            '월': {
                '1': { subject: '과학', room: '401' },
                '2': { subject: '과학', room: '402' },
                '3': null,
                '4': { subject: '과학', room: '403' },
                '5': null,
                '6': { subject: '과학', room: '404' },
                '7': null
            },
            '화': {
                '1': null,
                '2': null,
                '3': { subject: '과학', room: '401' },
                '4': null,
                '5': { subject: '과학', room: '402' },
                '6': null,
                '7': null
            },
            '수': {
                '1': { subject: '과학', room: '403' },
                '2': { subject: '과학', room: '404' },
                '3': null,
                '4': null,
                '5': null,
                '6': { subject: '동아리', room: '401' },
                '7': { subject: '동아리', room: '401' }
            },
            '목': {
                '1': null,
                '2': { subject: '과학', room: '402' },
                '3': { subject: '과학', room: '403' },
                '4': null,
                '5': null,
                '6': { subject: '과학', room: '404' },
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '401' },
                '2': { subject: '과학', room: '402' },
                '3': { subject: '과학', room: '403' },
                '4': null,
                '5': { subject: '과학', room: '404' },
                '6': null,
                '7': null
            }
        }
    },
    '이채영': {
        name: '이채영',
        extension: '005',
        schedule: {
            '월': {
                '1': { subject: '사회', room: '501' },
                '2': null,
                '3': { subject: '사회', room: '502' },
                '4': { subject: '사회', room: '503' },
                '5': null,
                '6': { subject: '사회', room: '504' },
                '7': null
            },
            '화': {
                '1': { subject: '사회', room: '501' },
                '2': { subject: '사회', room: '502' },
                '3': null,
                '4': null,
                '5': { subject: '사회', room: '503' },
                '6': null,
                '7': null
            },
            '수': {
                '1': null,
                '2': { subject: '사회', room: '504' },
                '3': { subject: '사회', room: '501' },
                '4': null,
                '5': { subject: '사회', room: '502' },
                '6': { subject: '동아리', room: '501' },
                '7': { subject: '동아리', room: '501' }
            },
            '목': {
                '1': { subject: '사회', room: '503' },
                '2': null,
                '3': { subject: '사회', room: '504' },
                '4': { subject: '사회', room: '501' },
                '5': null,
                '6': null,
                '7': null
            },
            '금': {
                '1': { subject: '창체', room: '501' },
                '2': null,
                '3': { subject: '사회', room: '502' },
                '4': { subject: '사회', room: '503' },
                '5': { subject: '사회', room: '504' },
                '6': null,
                '7': null
            }
        }
    }
};

// 현재 요일 반환
function getCurrentDay() {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return days[new Date().getDay()];
}

// 현재 교시 반환
function getCurrentPeriod() {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour * 60 + minute; // 분 단위로 변환
    
    // 학교 시간표 기준 (실제 시간)
    if (currentTime >= 520 && currentTime < 570) return '1';  // 08:40-09:30
    if (currentTime >= 580 && currentTime < 630) return '2';  // 09:40-10:30
    if (currentTime >= 640 && currentTime < 690) return '3';  // 10:40-11:30
    if (currentTime >= 700 && currentTime < 750) return '4';  // 11:40-12:30
    if (currentTime >= 810 && currentTime < 860) return '5';  // 13:30-14:20
    if (currentTime >= 880 && currentTime < 930) return '6';  // 14:40-15:30
    if (currentTime >= 940 && currentTime < 990) return '7';  // 15:40-16:30
    
    return null; // 수업 시간이 아님
}

// 교시별 시간 반환
function getPeriodTime(period) {
    const times = {
        '1': '08:40-09:30',
        '2': '09:40-10:30',
        '3': '10:40-11:30',
        '4': '11:40-12:30',
        '5': '13:30-14:20',
        '6': '14:40-15:30',
        '7': '15:40-16:30'
    };
    return times[period] || '';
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
                <table class="min-w-full border border-gray-200 rounded-xl" style="table-layout: fixed; width: 100%;">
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
                                    const isCurrent = currentDay === day && currentPeriod === period;
                                    return `
                                        <td class="px-4 py-3 text-center border border-gray-200 ${isCurrent ? 'bg-yellow-100 border-yellow-300' : ''}" style="width: 16%;">
                                            ${lesson ? `
                                                <div class="font-semibold text-gray-900">${lesson.subject}</div>
                                                <div class="text-sm text-gray-600">${lesson.room}호</div>
                                            ` : '-'}
                                        </td>
                                    `;
                                }).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <!-- 시간표 설명 -->
            <div class="mt-6 p-4 bg-gray-50 rounded-xl">
                <h3 class="font-semibold text-gray-900 mb-2">시간표 안내</h3>
                <ul class="text-sm text-gray-600 space-y-1">
                    <li>• 노란색 배경: 현재 수업 중인 교시</li>
                    <li>• 점심시간: 12:30-13:30 (4교시 후)</li>
                    <li>• 청소시간: 14:20-14:40 (5교시 후)</li>
                    <li>• 내선번호로도 검색 가능: ${teacher.extension}</li>
                </ul>
            </div>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = scheduleHtml;
    
    // 실시간 시간 업데이트
    setInterval(() => {
        const timeDisplay = document.getElementById('currentTimeDisplay');
        if (timeDisplay) {
            timeDisplay.textContent = formatCurrentTime();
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
                
                <!-- 빠른 검색 버튼 -->
                <div class="mt-4 flex flex-wrap gap-2">
                    <button onclick="searchTeacherByName('송하영')" class="toss-button-secondary text-sm px-3 py-2">
                        송하영 (001)
                    </button>
                    <button onclick="searchTeacherByName('백지헌')" class="toss-button-secondary text-sm px-3 py-2">
                        백지헌 (002)
                    </button>
                    <button onclick="searchTeacherByName('이나경')" class="toss-button-secondary text-sm px-3 py-2">
                        이나경 (003)
                    </button>
                    <button onclick="searchTeacherByName('박지원')" class="toss-button-secondary text-sm px-3 py-2">
                        박지원 (004)
                    </button>
                    <button onclick="searchTeacherByName('이채영')" class="toss-button-secondary text-sm px-3 py-2">
                        이채영 (005)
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

            <!-- 시트 템플릿 섹션 -->
            <div class="toss-card">
                <div class="toss-card-header">
                    <h2 class="toss-card-title">📊 시트 템플릿</h2>
                    <p class="toss-card-subtitle">자주 사용하는 시트를 미리 준비해보세요</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-6">
                    <!-- 결석계 시트 템플릿 -->
                    <div class="toss-info-card cursor-pointer hover:border-blue-300 transition-all duration-200" onclick="createSheetTemplate('absence')">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-calendar-times text-red-600 text-lg"></i>
                            </div>
                            <i class="fas fa-plus text-gray-400 text-sm"></i>
                        </div>
                        <h3 class="font-bold text-gray-900 mb-2">결석계 시트</h3>
                        <p class="text-gray-600 text-sm mb-3">학생별 결석 현황을 체계적으로 관리할 수 있는 시트입니다.</p>
                        <div class="flex items-center text-xs text-gray-500">
                            <i class="fas fa-users mr-1"></i>
                            <span>학생 관리</span>
                        </div>
                    </div>

                    <!-- 방과후학교 시트 템플릿 -->
                    <div class="toss-info-card cursor-pointer hover:border-green-300 transition-all duration-200" onclick="createSheetTemplate('afterschool')">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-chalkboard-teacher text-green-600 text-lg"></i>
                            </div>
                            <i class="fas fa-plus text-gray-400 text-sm"></i>
                        </div>
                        <h3 class="font-bold text-gray-900 mb-2">방과후학교 시트</h3>
                        <p class="text-gray-600 text-sm mb-3">방과후학교 운영 및 학생 관리를 위한 시트입니다.</p>
                        <div class="flex items-center text-xs text-gray-500">
                            <i class="fas fa-clock mr-1"></i>
                            <span>시간표 관리</span>
                        </div>
                    </div>

                    <!-- 창체동아리 시트 템플릿 -->
                    <div class="toss-info-card cursor-pointer hover:border-purple-300 transition-all duration-200" onclick="createSheetTemplate('creative')">
                        <div class="flex items-center justify-between mb-4">
                            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-users-cog text-purple-600 text-lg"></i>
                            </div>
                            <i class="fas fa-plus text-gray-400 text-sm"></i>
                        </div>
                        <h3 class="font-bold text-gray-900 mb-2">창체동아리 시트</h3>
                        <p class="text-gray-600 text-sm mb-3">창의적 체험활동 및 동아리 활동 관리를 위한 시트입니다.</p>
                        <div class="flex items-center text-xs text-gray-500">
                            <i class="fas fa-star mr-1"></i>
                            <span>활동 관리</span>
                        </div>
                    </div>
                </div>

                <!-- 시트 목록 -->
                <div id="sheetList" class="mt-8">
                    <h3 class="font-bold text-gray-900 mb-4">생성된 시트 목록</h3>
                    <div id="sheetListContent" class="space-y-3">
                        <!-- 동적으로 생성된 시트 목록이 여기에 표시됩니다 -->
                    </div>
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

// 시트 템플릿 생성 함수
function createSheetTemplate(type) {
    const sheetName = prompt('시트 이름을 입력해주세요:');
    if (!sheetName) return;

    const sheetData = {
        id: Date.now(),
        name: sheetName,
        type: type,
        createdAt: new Date().toISOString(),
        data: getDefaultSheetData(type)
    };

    // 로컬 스토리지에 저장
    const sheets = JSON.parse(localStorage.getItem('sheetTemplates') || '[]');
    sheets.push(sheetData);
    localStorage.setItem('sheetTemplates', JSON.stringify(sheets));

    // 시트 목록 업데이트
    updateSheetList();
    
    showNotification(`${sheetName} 시트가 생성되었습니다!`, 'success');
}

// 기본 시트 데이터 생성
function getDefaultSheetData(type) {
    switch(type) {
        case 'absence':
            return {
                students: [],
                absences: [],
                columns: ['번호', '이름', '결석일수', '지각일수', '조퇴일수', '출석일수', '비고']
            };
        case 'afterschool':
            return {
                programs: [],
                students: [],
                schedule: [],
                columns: ['프로그램명', '담당교사', '수업시간', '수강생수', '비고']
            };
        case 'creative':
            return {
                activities: [],
                students: [],
                records: [],
                columns: ['활동명', '담당교사', '활동일시', '참여학생수', '활동내용']
            };
        default:
            return {};
    }
}

// 시트 목록 업데이트
function updateSheetList() {
    const sheetListContent = document.getElementById('sheetListContent');
    if (!sheetListContent) return;

    const sheets = JSON.parse(localStorage.getItem('sheetTemplates') || '[]');
    
    if (sheets.length === 0) {
        sheetListContent.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-file-alt text-4xl mb-4"></i>
                <p>아직 생성된 시트가 없습니다.</p>
                <p class="text-sm mt-2">위의 템플릿을 클릭하여 시트를 만들어보세요!</p>
            </div>
        `;
        return;
    }

    sheetListContent.innerHTML = sheets.map(sheet => `
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div class="flex items-center">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
                    sheet.type === 'absence' ? 'bg-red-100' :
                    sheet.type === 'afterschool' ? 'bg-green-100' :
                    'bg-purple-100'
                }">
                    <i class="fas ${
                        sheet.type === 'absence' ? 'fa-calendar-times text-red-600' :
                        sheet.type === 'afterschool' ? 'fa-chalkboard-teacher text-green-600' :
                        'fa-users-cog text-purple-600'
                    }"></i>
                </div>
                <div>
                    <h4 class="font-semibold text-gray-900">${sheet.name}</h4>
                    <p class="text-sm text-gray-600">${getSheetTypeName(sheet.type)} • ${formatDate(sheet.createdAt)}</p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="openSheet('${sheet.id}')" class="toss-button-secondary text-sm px-3 py-2">
                    <i class="fas fa-edit mr-1"></i>편집
                </button>
                <button onclick="deleteSheet('${sheet.id}')" class="toss-button-secondary text-sm px-3 py-2 text-red-600 hover:bg-red-50">
                    <i class="fas fa-trash mr-1"></i>삭제
                </button>
            </div>
        </div>
    `).join('');
}

// 시트 타입 이름 반환
function getSheetTypeName(type) {
    switch(type) {
        case 'absence': return '결석계';
        case 'afterschool': return '방과후학교';
        case 'creative': return '창체동아리';
        default: return '기타';
    }
}

// 시트 열기
function openSheet(sheetId) {
    const sheets = JSON.parse(localStorage.getItem('sheetTemplates') || '[]');
    const sheet = sheets.find(s => s.id == sheetId);
    
    if (!sheet) {
        showNotification('시트를 찾을 수 없습니다.', 'error');
        return;
    }

    // 해당 문서 타입으로 이동
    selectDocument(sheet.type);
    
    // 시트 데이터 로드 (필요시)
    setTimeout(() => {
        showNotification(`${sheet.name} 시트를 열었습니다.`, 'success');
    }, 100);
}

// 시트 삭제
function deleteSheet(sheetId) {
    if (!confirm('정말로 이 시트를 삭제하시겠습니까?')) return;

    const sheets = JSON.parse(localStorage.getItem('sheetTemplates') || '[]');
    const filteredSheets = sheets.filter(s => s.id != sheetId);
    localStorage.setItem('sheetTemplates', JSON.stringify(filteredSheets));
    
    updateSheetList();
    showNotification('시트가 삭제되었습니다.', 'success');
}

// 날짜 포맷팅 함수
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
}

// 대시보드 초기화 (간소화된 버전)
function initializeDashboard() {
    // 시트 목록 업데이트
    updateSheetList();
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
window.createSheetTemplate = createSheetTemplate;
window.updateSheetList = updateSheetList;
window.openSheet = openSheet;
window.deleteSheet = deleteSheet;
window.searchTeacher = searchTeacher;
window.searchTeacherByName = searchTeacherByName;
window.showTeacherSchedule = showTeacherSchedule;

// 페이지 로드 시 샘플 데이터 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleStudentData();
});