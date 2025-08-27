// 결석계 누적 테이블 관리 시스템 (구글 시트 스타일)

// 전역 변수
let absenceRecords = [];
let currentEditingId = null;
let filteredRecords = [];
let selectedAbsenceRecords = new Set(); // 선택된 결석 기록들

// 결석계 테이블 메인 화면 렌더링
function renderAbsenceForm() {
    return `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-table mr-3" style="color: var(--toss-primary);"></i>
                            결석계 관리 테이블
                        </h2>
                        <p class="toss-card-subtitle">구글 시트처럼 누적 데이터를 관리하세요</p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="showAddAbsenceModal()" class="toss-button-primary text-sm">
                            <i class="fas fa-plus mr-1"></i>
                            새 결석 추가
                        </button>

                        <button onclick="exportAbsenceToGoogleSheets()" id="exportToSheetsBtn" class="toss-button-google text-sm" disabled>
                            <i class="fab fa-google mr-1"></i>
                            구글 시트 업로드 <span id="selectedCount" class="ml-1">(0개)</span>
                        </button>
                        <button onclick="showGoogleSheetsHelp()" class="toss-button-secondary text-sm" title="구글 시트 연동 도움말">
                            <i class="fas fa-question-circle"></i>
                        </button>

                        <button onclick="changeGoogleSheetsUrl()" class="toss-button-secondary text-sm">
                            <i class="fas fa-link mr-1"></i>
                            링크 변경
                        </button>
                        <button onclick="setAbsenceAppsScriptUrl()" class="toss-button-secondary text-sm" title="결석계용 Apps Script URL 설정">
                            <i class="fas fa-cog"></i>
                        </button>
                        <button onclick="testAbsenceAppsScriptConnection()" class="toss-button-secondary text-sm" title="결석계 Apps Script 연결 테스트">
                            <i class="fas fa-plug"></i>
                        </button>

                        <button onclick="exportAbsenceData()" class="toss-button-secondary text-sm">
                            <i class="fas fa-download mr-1"></i>
                            엑셀 내보내기
                        </button>
                    </div>
                </div>
            </div>

            <!-- 검색 및 필터 -->
            <div class="mb-6 p-4 bg-gray-50 rounded-xl">
                <!-- 첫 번째 줄: 학생 검색, 사유 필터, 초기화, 조회 -->
                <div class="grid md:grid-cols-4 gap-4 mb-4">
                    <div class="toss-form-group">
                        <label class="toss-label text-sm">학생 검색</label>
                        <input type="text" id="searchStudent" placeholder="이름 또는 번호" 
                               class="toss-input text-sm" onkeyup="filterAbsenceRecords()">
                    </div>
                    <div class="toss-form-group">
                        <label class="toss-label text-sm">사유 필터</label>
                        <select id="reasonFilter" class="toss-select text-sm" onchange="filterAbsenceRecords()">
                            <option value="">모든 사유</option>
                            <option value="질병">질병</option>
                            <option value="인정">인정</option>
                            <option value="기타">기타</option>
                        </select>
                    </div>
                    <div class="flex items-end">
                        <button onclick="clearFilters()" class="toss-button-secondary text-sm w-full">
                            <i class="fas fa-times mr-1"></i>
                            필터 초기화
                        </button>
                    </div>
                    <div class="flex items-end">
                        <button onclick="filterAbsenceRecords()" class="toss-button-primary text-sm w-full">
                            <i class="fas fa-search mr-1"></i>
                            조회
                        </button>
                    </div>
                </div>
                
                <!-- 두 번째 줄: 날짜 필터 -->
                <div class="grid md:grid-cols-4 gap-4 mb-4">
                    <div class="toss-form-group">
                        <label class="toss-label text-sm">빠른 필터</label>
                        <select id="periodFilter" class="toss-select text-sm" onchange="applyQuickDateFilter()">
                            <option value="">전체 기간</option>
                            <option value="thisMonth">이번 달</option>
                            <option value="lastMonth">지난 달</option>
                            <option value="thisYear">올해</option>
                        </select>
                    </div>
                    <div class="toss-form-group">
                        <label class="toss-label text-sm">시작 날짜</label>
                        <input type="date" id="startDateFilter" class="toss-input text-sm" onchange="filterAbsenceRecords()">
                    </div>
                    <div class="toss-form-group">
                        <label class="toss-label text-sm">종료 날짜</label>
                        <input type="date" id="endDateFilter" class="toss-input text-sm" onchange="filterAbsenceRecords()">
                    </div>
                    <div class="flex items-end">
                        <button onclick="clearDateFilter()" class="toss-button-secondary text-sm w-full">
                            <i class="fas fa-times mr-1"></i>
                            날짜 초기화
                        </button>
                    </div>
                </div>
            </div>

            <!-- 결석 통계 카드 -->
            <div id="absenceStats" class="grid md:grid-cols-4 gap-4 mb-6">
                <!-- 통계가 여기에 동적으로 추가됩니다 -->
            </div>

            <!-- 결석 테이블 -->
            <div class="overflow-x-auto">
                <div class="min-w-full bg-white border border-gray-200 rounded-xl">
                    <!-- 테이블 헤더 -->
                    <div class="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <div class="grid grid-cols-12 gap-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            <div class="col-span-1 text-center">
                                <input type="checkbox" id="selectAllAbsence" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" onchange="toggleAllAbsenceRecords(this)">
                                <label for="selectAllAbsence" class="ml-1 cursor-pointer">전체</label>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('studentNumber')">
                                번호 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('studentName')">
                                이름 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('studentGender')">
                                성별 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('parentName')">
                                학부모 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors whitespace-nowrap" onclick="sortAbsenceTable('startDate')">
                                시작일 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors whitespace-nowrap" onclick="sortAbsenceTable('endDate')">
                                종료일 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('days')">
                                일수 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors" onclick="sortAbsenceTable('reason')">
                                사유 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-1 text-center cursor-pointer hover:text-blue-600 transition-colors whitespace-nowrap" onclick="sortAbsenceTable('submittedAt')">
                                제출일 <i class="fas fa-sort ml-1"></i>
                            </div>
                            <div class="col-span-2 text-center">관리</div>
                        </div>
                    </div>
                    
                    <!-- 테이블 바디 -->
                    <div id="absenceTableBody">
                        <!-- 결석 기록들이 여기에 동적으로 추가됩니다 -->
                    </div>
                </div>
            </div>

            <!-- 페이지네이션 -->
            <div id="absencePagination" class="flex justify-center mt-6">
                <!-- 페이지네이션이 여기에 동적으로 추가됩니다 -->
            </div>
        </div>

        <!-- 결석 추가/편집 모달 -->
        <div id="absenceModal" class="fixed inset-0 bg-black bg-opacity-50 hidden z-50">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-6">
                            <h3 id="modalTitle" class="text-xl font-bold text-gray-900">새 결석 추가</h3>
                            <button onclick="closeAbsenceModal()" class="text-gray-400 hover:text-gray-600">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <form id="absenceModalForm" class="space-y-6">
                            <!-- 학생 선택 섹션 -->
                            <div class="toss-form-section">
                                <h4 class="font-semibold text-gray-900 mb-4">
                                    <i class="fas fa-user-graduate mr-2"></i>
                                    학생 선택
                                </h4>
                                
                                <div id="studentQuickSelect" class="mb-4">
                                    <!-- 학생 번호 빠른 선택이 여기에 추가됩니다 -->
                                </div>
                                
                                <div class="grid md:grid-cols-3 gap-4">
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalStudentNumber">학번</label>
                                        <input type="number" id="modalStudentNumber" 
                                               class="toss-input bg-blue-50 border-blue-200" required 
                                               placeholder="학번을 위에서 클릭하세요">
                                    </div>
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalStudentName">이름</label>
                                        <input type="text" id="modalStudentName" 
                                               class="toss-input bg-blue-50 border-blue-200" required 
                                               placeholder="자동 입력됩니다">
                                    </div>
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalStudentGender">성별</label>
                                        <input type="text" id="modalStudentGender" 
                                               class="toss-input bg-blue-50 border-blue-200" required 
                                               placeholder="자동 입력됩니다">
                                    </div>
                                </div>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalParentName">학부모명</label>
                                        <input type="text" id="modalParentName" 
                                               class="toss-input bg-blue-50 border-blue-200" required 
                                               placeholder="자동 입력됩니다">
                                    </div>
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalParentRelation">관계</label>
                                        <input type="text" id="modalParentRelation" 
                                               class="toss-input bg-blue-50 border-blue-200" required 
                                               placeholder="자동 입력됩니다">
                                    </div>
                                </div>
                            </div>

                            <!-- 결석 정보 섹션 -->
                            <div class="toss-form-section">
                                <h4 class="font-semibold text-gray-900 mb-4">
                                    <i class="fas fa-calendar-alt mr-2"></i>
                                    결석 정보
                                </h4>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalAbsenceStartDate">결석 시작일</label>
                                        <input type="date" id="modalAbsenceStartDate" 
                                               class="toss-input" required>
                                    </div>
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalAbsenceEndDate">결석 종료일</label>
                                        <input type="date" id="modalAbsenceEndDate" 
                                               class="toss-input" required>
                                    </div>
                                </div>
                                
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalAbsenceReason">결석 사유</label>
                                        <select id="modalAbsenceReason" class="toss-select" required>
                                            <option value="">선택해주세요</option>
                                            <option value="질병">질병</option>
                                            <option value="인정">인정</option>
                                            <option value="기타">기타</option>
                                        </select>
                                    </div>
                                    <div class="toss-form-group">
                                        <label class="toss-label" for="modalSubmissionDate">제출일</label>
                                        <input type="date" id="modalSubmissionDate" 
                                               class="toss-input" required>
                                    </div>
                                </div>
                                
                                <div class="toss-form-group">
                                    <label class="toss-label" for="modalAbsenceDetails">상세 사유</label>
                                    <textarea id="modalAbsenceDetails" 
                                              class="toss-textarea" rows="3" required
                                              placeholder="결석 사유를 자세히 적어주세요"></textarea>
                                </div>
                                
                                <div id="calculatedDays" class="p-3 bg-blue-50 border border-blue-200 rounded-lg hidden">
                                    <div class="flex items-center">
                                        <i class="fas fa-calculator text-blue-600 mr-2"></i>
                                        <span class="text-blue-800 font-medium">자동 계산된 결석일수: <span id="dayCount">0</span>일</span>
                                    </div>
                                </div>
                            </div>

                            <!-- 버튼 그룹 -->
                            <div class="flex gap-3 pt-6 border-t">
                                <button type="submit" class="toss-button-primary flex-1">
                                    <i class="fas fa-save mr-2"></i>
                                    저장
                                </button>
                                <button type="button" onclick="closeAbsenceModal()" class="toss-button-secondary">
                                    취소
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 결석 기록 로드
async function loadAbsenceRecords() {
    try {
        const response = await fetch('tables/absence_records?limit=1000&sort=created_at');
        const data = await response.json();
        absenceRecords = data.data || [];
        filteredRecords = absenceRecords;
        renderAbsenceTable();
        renderAbsenceStats();
    } catch (error) {
        console.error('결석 기록 로드 오류:', error);
        // 로컬 스토리지에서 로드
        const localData = localStorage.getItem('absenceRecords');
        if (localData) {
            absenceRecords = JSON.parse(localData);
            filteredRecords = absenceRecords;
            renderAbsenceTable();
            renderAbsenceStats();
        }
    }
}

// 결석 테이블 렌더링
function renderAbsenceTable() {
    const tableBody = document.getElementById('absenceTableBody');
    if (!tableBody) return;

    if (filteredRecords.length === 0) {
        tableBody.innerHTML = `
            <div class="text-center py-12 text-gray-500">
                <i class="fas fa-inbox text-4xl mb-4"></i>
                <p class="text-lg font-medium mb-2">결석 기록이 없습니다</p>
                <p class="text-sm">새 결석을 추가해보세요</p>
            </div>
        `;
        return;
    }

    // 정렬 상태에 따른 정렬 적용 (기본: 등록일 최신순)
    let sortedRecords = [...filteredRecords];
    if (sortState && sortState.column) {
        sortedRecords.sort((a, b) => {
            let aVal, bVal;
            switch (sortState.column) {
                case 'studentNumber':
                    aVal = parseInt(a.student_number || a.studentNumber || 0);
                    bVal = parseInt(b.student_number || b.studentNumber || 0);
                    break;
                case 'studentName':
                    aVal = (a.student_name || a.studentName || '').toLowerCase();
                    bVal = (b.student_name || b.studentName || '').toLowerCase();
                    break;
                case 'studentGender':
                    aVal = (a.student_gender || a.studentGender || '').toLowerCase();
                    bVal = (b.student_gender || b.studentGender || '').toLowerCase();
                    break;
                case 'parentName':
                    aVal = (a.parent_name || a.parentName || '').toLowerCase();
                    bVal = (b.parent_name || b.parentName || '').toLowerCase();
                    break;
                case 'startDate':
                    aVal = new Date(a.absence_start_date || a.startDate || '1970-01-01');
                    bVal = new Date(b.absence_start_date || b.startDate || '1970-01-01');
                    break;
                case 'endDate':
                    aVal = new Date(a.absence_end_date || a.endDate || '1970-01-01');
                    bVal = new Date(b.absence_end_date || b.endDate || '1970-01-01');
                    break;
                case 'days':
                    aVal = parseInt(a.absence_days || a.days || 0);
                    bVal = parseInt(b.absence_days || b.days || 0);
                    break;
                case 'reason':
                    aVal = (a.absence_reason || a.reason || '').toLowerCase();
                    bVal = (b.absence_reason || b.reason || '').toLowerCase();
                    break;
                case 'submittedAt':
                    aVal = new Date(a.submission_date || a.submittedAt || a.created_at || '1970-01-01');
                    bVal = new Date(b.submission_date || b.submittedAt || b.created_at || '1970-01-01');
                    break;
                default:
                    return 0;
            }
            let comparison = 0;
            if (aVal > bVal) comparison = 1;
            else if (aVal < bVal) comparison = -1;
            return sortState.ascending ? comparison : -comparison;
        });
    } else {
        sortedRecords.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    tableBody.innerHTML = sortedRecords.map(record => `
        <div class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div class="grid grid-cols-12 gap-4 px-4 py-4 text-sm">
                <div class="col-span-1 text-center">
                    <input type="checkbox" class="absence-checkbox w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" 
                           value="${record.id}" onchange="updateAbsenceSelection()">
                </div>
                <div class="col-span-1 text-center font-medium text-blue-600">
                    ${record.student_number}
                </div>
                <div class="col-span-1 text-center font-medium">
                    ${record.student_name}
                </div>
                <div class="col-span-1 text-center text-gray-600">
                    ${record.student_gender}
                </div>
                <div class="col-span-1 text-center text-gray-600">
                    ${record.parent_name}
                </div>
                <div class="col-span-1 text-center whitespace-nowrap">
                    ${formatDate(record.absence_start_date)}
                </div>
                <div class="col-span-1 text-center whitespace-nowrap">
                    ${formatDate(record.absence_end_date)}
                </div>
                <div class="col-span-1 text-center font-bold text-red-600">
                    ${record.absence_days}일
                </div>
                <div class="col-span-1 text-center">
                    <span class="inline-block px-2 py-1 rounded-full text-xs font-medium ${getReasonColor(record.absence_reason)}">
                        ${record.absence_reason}
                    </span>
                </div>
                <div class="col-span-1 text-center text-gray-600 whitespace-nowrap">
                    ${formatDate(record.submission_date)}
                </div>
                <div class="col-span-2 text-center">
                    <div class="flex justify-center gap-1">
                        <button onclick="editAbsenceRecord('${record.id}')" 
                                class="text-blue-600 hover:text-blue-800 p-1" title="편집">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="viewAbsenceDetails('${record.id}')" 
                                class="text-green-600 hover:text-green-800 p-1" title="상세보기">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="deleteAbsenceRecord('${record.id}')" 
                                class="text-red-600 hover:text-red-800 p-1" title="삭제">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // 전체 선택 체크박스 상태 업데이트
    updateSelectAllCheckbox();
}

// 결석 통계 렌더링
function renderAbsenceStats() {
    const statsContainer = document.getElementById('absenceStats');
    if (!statsContainer) return;

    const totalRecords = filteredRecords.length;
    const totalDays = filteredRecords.reduce((sum, record) => sum + (record.absence_days || 0), 0);
    const thisMonthRecords = filteredRecords.filter(record => {
        const recordDate = new Date(record.created_at);
        const now = new Date();
        return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
    }).length;
    
    const uniqueStudents = new Set(filteredRecords.map(record => record.student_number)).size;

    statsContainer.innerHTML = `
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div class="flex items-center">
                <div class="p-2 bg-blue-100 rounded-lg">
                    <i class="fas fa-list-alt text-blue-600"></i>
                </div>
                <div class="ml-3">
                    <p class="text-sm text-gray-600">총 결석 건수</p>
                    <p class="text-2xl font-bold text-blue-600">${totalRecords}</p>
                </div>
            </div>
        </div>
        
        <div class="bg-red-50 border border-red-200 rounded-xl p-4">
            <div class="flex items-center">
                <div class="p-2 bg-red-100 rounded-lg">
                    <i class="fas fa-calendar-times text-red-600"></i>
                </div>
                <div class="ml-3">
                    <p class="text-sm text-gray-600">총 결석 일수</p>
                    <p class="text-2xl font-bold text-red-600">${totalDays}일</p>
                </div>
            </div>
        </div>
        
        <div class="bg-green-50 border border-green-200 rounded-xl p-4">
            <div class="flex items-center">
                <div class="p-2 bg-green-100 rounded-lg">
                    <i class="fas fa-calendar-month text-green-600"></i>
                </div>
                <div class="ml-3">
                    <p class="text-sm text-gray-600">이번 달</p>
                    <p class="text-2xl font-bold text-green-600">${thisMonthRecords}</p>
                </div>
            </div>
        </div>
        
        <div class="bg-purple-50 border border-purple-200 rounded-xl p-4">
            <div class="flex items-center">
                <div class="p-2 bg-purple-100 rounded-lg">
                    <i class="fas fa-users text-purple-600"></i>
                </div>
                <div class="ml-3">
                    <p class="text-sm text-gray-600">결석 학생 수</p>
                    <p class="text-2xl font-bold text-purple-600">${uniqueStudents}명</p>
                </div>
            </div>
        </div>
    `;
}

// 학생 빠른 선택 버튼 렌더링
function renderStudentQuickSelect() {
    const students = getStudentList ? getStudentList() : [];
    const quickSelectDiv = document.getElementById('studentQuickSelect');
    
    if (!quickSelectDiv) return;

    if (students.length === 0) {
        quickSelectDiv.innerHTML = `
            <label class="toss-label text-sm mb-2">학번 빠른 선택</label>
            <div class="text-center py-6 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
                <i class="fas fa-users text-3xl text-gray-400 mb-2"></i>
                <p class="text-gray-500 text-sm mb-2">등록된 학생이 없습니다</p>
                <button type="button" onclick="selectDocument('classmanage')" 
                        class="text-blue-600 hover:underline text-sm">
                    우리반 관리에서 학생을 먼저 등록하세요 →
                </button>
            </div>
        `;
        return;
    }

    // 번호순 정렬
    students.sort((a, b) => a.number - b.number);

    quickSelectDiv.innerHTML = `
        <label class="toss-label text-sm mb-2">학번 빠른 선택 (총 ${students.length}명)</label>
        <div class="grid grid-cols-6 md:grid-cols-8 gap-2">
            ${students.map(student => `
                <button type="button" onclick="quickSelectStudent(${student.id})"
                        class="quick-select-btn px-3 py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
                    <div class="font-bold text-blue-600">${student.number}</div>
                    <div class="text-xs text-gray-600 truncate">${student.name}</div>
                </button>
            `).join('')}
        </div>
        <p class="text-xs text-gray-500 mt-2">
            <i class="fas fa-info-circle mr-1"></i>
            학번을 클릭하면 학생 정보가 자동으로 입력됩니다
        </p>
    `;
}

// 학생 빠른 선택
function quickSelectStudent(studentId) {
    console.log('quickSelectStudent 호출됨 - studentId:', studentId);
    
    const students = getStudentList ? getStudentList() : [];
    console.log('학생 목록:', students);
    
    const student = students.find(s => s.id === studentId);
    console.log('선택된 학생:', student);
    
    if (!student) {
        console.error('학생을 찾을 수 없습니다. studentId:', studentId, 'students:', students);
        showNotification('학생 정보를 찾을 수 없습니다.', 'error');
        return;
    }

    // 모든 빠른 선택 버튼 스타일 초기화
    document.querySelectorAll('.quick-select-btn').forEach(btn => {
        btn.classList.remove('border-blue-500', 'bg-blue-100');
        btn.classList.add('border-gray-200');
    });

    // 선택된 버튼 하이라이트
    event.target.closest('.quick-select-btn').classList.remove('border-gray-200');
    event.target.closest('.quick-select-btn').classList.add('border-blue-500', 'bg-blue-100');

    // 폼 필드 자동 입력 및 스타일 변경
    const studentNumberInput = document.getElementById('modalStudentNumber');
    const studentNameInput = document.getElementById('modalStudentName');
    const studentGenderInput = document.getElementById('modalStudentGender');
    const parentNameInput = document.getElementById('modalParentName');
    const parentRelationInput = document.getElementById('modalParentRelation');
    
    if (studentNumberInput) {
        studentNumberInput.value = student.number;
        studentNumberInput.classList.remove('bg-blue-50', 'border-blue-200');
        studentNumberInput.classList.add('bg-green-50', 'border-green-300');
    }
    
    if (studentNameInput) {
        studentNameInput.value = student.name;
        studentNameInput.classList.remove('bg-blue-50', 'border-blue-200');
        studentNameInput.classList.add('bg-green-50', 'border-green-300');
    }
    
    if (studentGenderInput) {
        studentGenderInput.value = student.gender || '';
        studentGenderInput.classList.remove('bg-blue-50', 'border-blue-200');
        studentGenderInput.classList.add('bg-green-50', 'border-green-300');
    }
    
    if (parentNameInput) {
        parentNameInput.value = student.parentName || '';
        parentNameInput.classList.remove('bg-blue-50', 'border-blue-200');
        parentNameInput.classList.add('bg-green-50', 'border-green-300');
    }
    
    if (parentRelationInput) {
        parentRelationInput.value = student.parentRelation || '';
        parentRelationInput.classList.remove('bg-blue-50', 'border-blue-200');
        parentRelationInput.classList.add('bg-green-50', 'border-green-300');
    }

    showNotification(`${student.name} 학생 정보가 자동 입력되었습니다. ✓`, 'success');
}

// 새 결석 추가 모달 표시
function showAddAbsenceModal() {
    console.log('새 결석 추가 모달 표시');
    
    currentEditingId = null;
    document.getElementById('modalTitle').textContent = '새 결석 추가';
    document.getElementById('absenceModalForm').reset();
    
    // 학생 정보 필드 초기화 및 스타일 복원
    ['modalStudentNumber', 'modalStudentName', 'modalStudentGender', 'modalParentName', 'modalParentRelation'].forEach(id => {
        const field = document.getElementById(id);
        if (field) {
            field.value = '';
            field.classList.remove('bg-green-50', 'border-green-300');
            field.classList.add('bg-blue-50', 'border-blue-200');
        }
    });
    
    // 오늘 날짜를 제출일과 결석일에 설정
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('modalSubmissionDate').value = today;
    document.getElementById('modalAbsenceStartDate').value = today;
    document.getElementById('modalAbsenceEndDate').value = today;
    
    renderStudentQuickSelect();
    document.getElementById('absenceModal').classList.remove('hidden');
    
    // 날짜 변경 이벤트 리스너 추가
    setTimeout(() => {
        const startDateInput = document.getElementById('modalAbsenceStartDate');
        const endDateInput = document.getElementById('modalAbsenceEndDate');
        
        if (startDateInput && endDateInput) {
            startDateInput.addEventListener('change', calculateAbsenceDaysInModal);
            endDateInput.addEventListener('change', calculateAbsenceDaysInModal);
        }
        
        // 초기 날짜 계산 실행
        calculateAbsenceDaysInModal();
    }, 100);
}

// 결석 기록 편집
function editAbsenceRecord(recordId) {
    const record = absenceRecords.find(r => r.id === recordId);
    if (!record) return;

    currentEditingId = recordId;
    document.getElementById('modalTitle').textContent = '결석 기록 편집';
    
    // 폼에 기존 데이터 입력
    document.getElementById('modalStudentNumber').value = record.student_number;
    document.getElementById('modalStudentName').value = record.student_name;
    document.getElementById('modalStudentGender').value = record.student_gender;
    document.getElementById('modalParentName').value = record.parent_name;
    document.getElementById('modalParentRelation').value = record.parent_relation;
    document.getElementById('modalAbsenceStartDate').value = record.absence_start_date.split('T')[0];
    document.getElementById('modalAbsenceEndDate').value = record.absence_end_date.split('T')[0];
    document.getElementById('modalAbsenceReason').value = record.absence_reason;
    document.getElementById('modalAbsenceDetails').value = record.absence_details;
    document.getElementById('modalSubmissionDate').value = record.submission_date.split('T')[0];
    
    renderStudentQuickSelect();
    calculateAbsenceDaysInModal();
    document.getElementById('absenceModal').classList.remove('hidden');
}

// 결석 기록 상세보기
function viewAbsenceDetails(recordId) {
    const record = absenceRecords.find(r => r.id === recordId);
    if (!record) return;

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50';
    modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-2xl max-w-2xl w-full">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-bold text-gray-900">결석 기록 상세보기</h3>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-gray-600">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <div class="space-y-6">
                        <div class="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 class="font-semibold text-gray-900 mb-3">학생 정보</h4>
                                <div class="space-y-2 text-sm">
                                    <p><span class="text-gray-600">학번:</span> <span class="font-medium">${record.student_number}</span></p>
                                    <p><span class="text-gray-600">이름:</span> <span class="font-medium">${record.student_name}</span></p>
                                    <p><span class="text-gray-600">성별:</span> <span class="font-medium">${record.student_gender}</span></p>
                                </div>
                            </div>
                            <div>
                                <h4 class="font-semibold text-gray-900 mb-3">학부모 정보</h4>
                                <div class="space-y-2 text-sm">
                                    <p><span class="text-gray-600">성명:</span> <span class="font-medium">${record.parent_name}</span></p>
                                    <p><span class="text-gray-600">관계:</span> <span class="font-medium">${record.parent_relation}</span></p>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h4 class="font-semibold text-gray-900 mb-3">결석 정보</h4>
                            <div class="grid md:grid-cols-2 gap-4 text-sm">
                                <p><span class="text-gray-600">시작일:</span> <span class="font-medium">${formatDate(record.absence_start_date)}</span></p>
                                <p><span class="text-gray-600">종료일:</span> <span class="font-medium">${formatDate(record.absence_end_date)}</span></p>
                                <p><span class="text-gray-600">결석일수:</span> <span class="font-bold text-red-600">${record.absence_days}일</span></p>
                                <p><span class="text-gray-600">사유:</span> <span class="font-medium">${record.absence_reason}</span></p>
                            </div>
                        </div>
                        
                        <div>
                            <h4 class="font-semibold text-gray-900 mb-3">상세 사유</h4>
                            <div class="p-4 bg-gray-50 rounded-lg text-sm">
                                ${record.absence_details}
                            </div>
                        </div>
                        
                        <div class="text-sm text-gray-500">
                            <p>제출일: ${formatDate(record.submission_date)}</p>
                            <p>등록일: ${formatDate(record.created_at)}</p>
                        </div>
                    </div>
                    
                    <div class="flex justify-end gap-3 mt-6 pt-6 border-t">
                        <button onclick="editAbsenceRecord('${record.id}'); this.closest('.fixed').remove();" 
                                class="toss-button-primary">
                            편집
                        </button>
                        <button onclick="this.closest('.fixed').remove()" class="toss-button-secondary">
                            닫기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 결석 기록 삭제
async function deleteAbsenceRecord(recordId) {
    if (!confirm('이 결석 기록을 삭제하시겠습니까?')) return;

    try {
        await fetch(`tables/absence_records/${recordId}`, {
            method: 'DELETE'
        });
        
        absenceRecords = absenceRecords.filter(r => r.id !== recordId);
        filteredRecords = filteredRecords.filter(r => r.id !== recordId);
        
        // 로컬 스토리지 업데이트
        localStorage.setItem('absenceRecords', JSON.stringify(absenceRecords));
        
        renderAbsenceTable();
        renderAbsenceStats();
        showNotification('결석 기록이 삭제되었습니다.', 'success');
    } catch (error) {
        console.error('삭제 오류:', error);
        showNotification('삭제 중 오류가 발생했습니다.', 'error');
    }
}

// 모달 닫기
function closeAbsenceModal() {
    document.getElementById('absenceModal').classList.add('hidden');
    currentEditingId = null;
}

// 모달에서 결석일수 계산
function calculateAbsenceDaysInModal() {
    const startDate = document.getElementById('modalAbsenceStartDate').value;
    const endDate = document.getElementById('modalAbsenceEndDate').value;
    const calculatedDaysDiv = document.getElementById('calculatedDays');
    const dayCountSpan = document.getElementById('dayCount');
    
    if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const dayDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        
        if (dayDiff > 0) {
            dayCountSpan.textContent = dayDiff;
            calculatedDaysDiv.classList.remove('hidden');
        } else {
            calculatedDaysDiv.classList.add('hidden');
        }
    } else {
        calculatedDaysDiv.classList.add('hidden');
    }
}

// 결석 기록 저장
async function saveAbsenceRecord(formData) {
    // DOM에서 직접 값을 읽어옴 (readonly 필드 때문에 FormData가 제대로 작동하지 않을 수 있음)
    const studentNumber = document.getElementById('modalStudentNumber').value;
    const studentName = document.getElementById('modalStudentName').value;
    const studentGender = document.getElementById('modalStudentGender').value;
    const parentName = document.getElementById('modalParentName').value;
    const parentRelation = document.getElementById('modalParentRelation').value;
    const absenceStartDate = document.getElementById('modalAbsenceStartDate').value;
    const absenceEndDate = document.getElementById('modalAbsenceEndDate').value;
    const absenceReason = document.getElementById('modalAbsenceReason').value;
    const absenceDetails = document.getElementById('modalAbsenceDetails').value;
    const submissionDate = document.getElementById('modalSubmissionDate').value;
    
    const startDate = new Date(absenceStartDate);
    const endDate = new Date(absenceEndDate);
    const absenceDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

    const recordData = {
        student_number: parseInt(studentNumber),
        student_name: studentName,
        student_gender: studentGender,
        parent_name: parentName,
        parent_relation: parentRelation,
        absence_start_date: absenceStartDate,
        absence_end_date: absenceEndDate,
        absence_days: absenceDays,
        absence_reason: absenceReason,
        absence_details: absenceDetails,
        submission_date: submissionDate,
        created_at: new Date().toISOString()
    };

    try {
        let response;
        if (currentEditingId) {
            // 편집
            response = await fetch(`tables/absence_records/${currentEditingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recordData)
            });
        } else {
            // 새로 추가
            recordData.id = `absence_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            response = await fetch('tables/absence_records', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recordData)
            });
        }

        const savedRecord = await response.json();
        
        if (currentEditingId) {
            // 기존 기록 업데이트
            const index = absenceRecords.findIndex(r => r.id === currentEditingId);
            if (index !== -1) {
                absenceRecords[index] = savedRecord;
            }
        } else {
            // 새 기록 추가
            absenceRecords.unshift(savedRecord);
        }
        
        // 로컬 스토리지 업데이트
        localStorage.setItem('absenceRecords', JSON.stringify(absenceRecords));
        
        filteredRecords = absenceRecords;
        renderAbsenceTable();
        renderAbsenceStats();
        closeAbsenceModal();
        
        showNotification(
            currentEditingId ? '결석 기록이 수정되었습니다.' : '새 결석 기록이 추가되었습니다.',
            'success'
        );
    } catch (error) {
        console.error('저장 오류:', error);
        
        // API 실패 시 로컬 스토리지에 저장
        if (currentEditingId) {
            const index = absenceRecords.findIndex(r => r.id === currentEditingId);
            if (index !== -1) {
                absenceRecords[index] = { ...recordData, id: currentEditingId };
            }
        } else {
            recordData.id = `absence_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            absenceRecords.unshift(recordData);
        }
        
        localStorage.setItem('absenceRecords', JSON.stringify(absenceRecords));
        filteredRecords = absenceRecords;
        renderAbsenceTable();
        renderAbsenceStats();
        closeAbsenceModal();
        
        showNotification('결석 기록이 로컬에 저장되었습니다.', 'info');
    }
}

// 필터링
function filterAbsenceRecords() {
    const searchTerm = document.getElementById('searchStudent')?.value.toLowerCase() || '';
    const reasonFilter = document.getElementById('reasonFilter')?.value || '';
    const startDateFilter = document.getElementById('startDateFilter')?.value || '';
    const endDateFilter = document.getElementById('endDateFilter')?.value || '';

    filteredRecords = absenceRecords.filter(record => {
        // 검색어 필터 (속성명 수정)
        const matchesSearch = !searchTerm || 
            (record.studentName && record.studentName.toLowerCase().includes(searchTerm)) ||
            (record.student_name && record.student_name.toLowerCase().includes(searchTerm)) ||
            (record.studentNumber && record.studentNumber.toString().includes(searchTerm)) ||
            (record.student_number && record.student_number.toString().includes(searchTerm));

        // 고급 날짜 필터 (시작일-종료일 범위)
        let matchesPeriod = true;
        if (startDateFilter || endDateFilter) {
            // 결석 시작일을 기준으로 필터링 (정확한 필드 사용)
            const recordStartDate = new Date(record.absence_start_date || record.startDate || record.start_date);
            
            if (startDateFilter) {
                const filterStartDate = new Date(startDateFilter);
                if (recordStartDate < filterStartDate) {
                    matchesPeriod = false;
                }
            }
            
            if (endDateFilter) {
                const filterEndDate = new Date(endDateFilter);
                if (recordStartDate > filterEndDate) {
                    matchesPeriod = false;
                }
            }
        }

        // 사유 필터 (속성명 수정)
        const matchesReason = !reasonFilter || 
            (record.reason === reasonFilter) ||
            (record.absence_reason === reasonFilter);

        return matchesSearch && matchesPeriod && matchesReason;
    });

    // 필터링 후 선택 상태 초기화
    selectedAbsenceRecords.clear();
    updateAbsenceSelection();

    renderAbsenceTable();
    renderAbsenceStats();
}

// 필터 초기화
function clearFilters() {
    document.getElementById('searchStudent').value = '';
    document.getElementById('periodFilter').value = '';
    document.getElementById('reasonFilter').value = '';
    clearDateFilter();
    
    // 선택 상태 초기화
    selectedAbsenceRecords.clear();
    updateAbsenceSelection();
    
    filteredRecords = absenceRecords;
    renderAbsenceTable();
    renderAbsenceStats();
}

// 엑셀 내보내기
function exportAbsenceData() {
    if (filteredRecords.length === 0) {
        showNotification('내보낼 데이터가 없습니다.', 'warning');
        return;
    }

    const csvContent = [
        ['학번', '이름', '성별', '학부모명', '관계', '결석시작일', '결석종료일', '결석일수', '사유', '상세사유', '제출일', '등록일'],
        ...filteredRecords.map(record => [
            record.student_number,
            record.student_name,
            record.student_gender,
            record.parent_name,
            record.parent_relation,
            formatDate(record.absence_start_date),
            formatDate(record.absence_end_date),
            record.absence_days,
            record.absence_reason,
            record.absence_details,
            formatDate(record.submission_date),
            formatDate(record.created_at)
        ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `결석기록_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    showNotification('결석 기록을 엑셀 파일로 내보냈습니다.', 'success');
}

// 유틸리티 함수들
function formatDate(dateString) {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('ko-KR');
}

function getReasonColor(reason) {
    const colors = {
        '질병': 'bg-red-100 text-red-800',
        '인정': 'bg-green-100 text-green-800',
        '기타': 'bg-gray-100 text-gray-800'
    };
    return colors[reason] || colors['기타'];
}

// 결석계 폼 초기화 함수
function initializeAbsenceForm() {
    console.log('결석계 폼 초기화 시작');
    
    // 학생 목록 확인
    const students = getStudentList ? getStudentList() : [];
    console.log('결석계에서 학생 목록 확인:', students);
    
    // 결석 기록 로드
    loadAbsenceRecords();
    
    // 모달 폼 이벤트 리스너 등록
    setTimeout(() => {
        const modalForm = document.getElementById('absenceModalForm');
        if (modalForm) {
            modalForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('결석계 폼 제출됨');
                
                const formData = new FormData(this);
                
                // 유효성 검사 - DOM에서 직접 값 확인
                const studentNumber = document.getElementById('modalStudentNumber').value;
                const studentName = document.getElementById('modalStudentName').value;
                const absenceStartDate = document.getElementById('modalAbsenceStartDate').value;
                const absenceEndDate = document.getElementById('modalAbsenceEndDate').value;
                
                console.log('폼 데이터 확인:', {
                    studentNumber,
                    studentName,
                    absenceStartDate,
                    absenceEndDate
                });
                
                if (!studentNumber || !studentName) {
                    console.warn('학생 정보 누락');
                    showNotification('학생을 선택해주세요.', 'warning');
                    return;
                }
                
                if (!absenceStartDate || !absenceEndDate) {
                    console.warn('결석 기간 누락');
                    showNotification('결석 기간을 입력해주세요.', 'warning');
                    return;
                }
                
                const startDate = new Date(absenceStartDate);
                const endDate = new Date(absenceEndDate);
                if (endDate < startDate) {
                    console.warn('날짜 순서 오류');
                    showNotification('결석 종료일이 시작일보다 빠를 수 없습니다.', 'warning');
                    return;
                }
                
                console.log('유효성 검사 통과, 저장 시작');
                saveAbsenceRecord(formData);
            });
        }
    }, 200);
}



// 빠른 날짜 필터 적용
function applyQuickDateFilter() {
    const periodFilter = document.getElementById('periodFilter').value;
    const today = new Date();
    let startStr = '';
    let endStr = '';

    // Helper: pad 2 digits
    const pad2 = (n) => String(n).padStart(2, '0');
    // Helper: get last day of month with custom rule (Feb = 28)
    const getLastDay = (year, month1to12) => {
        const thirtyOne = [1, 3, 5, 7, 8, 10, 12];
        const thirty = [4, 6, 9, 11];
        if (month1to12 === 2) return 28; // 요구사항: 2월은 28일 고정
        if (thirtyOne.includes(month1to12)) return 31;
        if (thirty.includes(month1to12)) return 30;
        // fallback to native
        return new Date(year, month1to12, 0).getDate();
    };

    switch (periodFilter) {
        case 'thisMonth': {
            const y = today.getFullYear();
            const m = today.getMonth() + 1; // 1~12
            startStr = `${y}-${pad2(m)}-01`;
            endStr = `${y}-${pad2(m)}-${pad2(getLastDay(y, m))}`;
            break;
        }
        case 'lastMonth': {
            let y = today.getFullYear();
            let m = today.getMonth(); // last month in 1~12 terms
            if (m === 0) { // January → previous year December
                y = y - 1;
                m = 12;
            }
            startStr = `${y}-${pad2(m)}-01`;
            endStr = `${y}-${pad2(m)}-${pad2(getLastDay(y, m))}`;
            break;
        }
        case 'thisYear': {
            const y = today.getFullYear();
            startStr = `${y}-01-01`;
            endStr = `${y}-12-31`;
            break;
        }
        default:
            clearDateFilter();
            return;
    }

    document.getElementById('startDateFilter').value = startStr;
    document.getElementById('endDateFilter').value = endStr;

    filterAbsenceRecords();
}

// 날짜 필터 초기화
function clearDateFilter() {
    document.getElementById('startDateFilter').value = '';
    document.getElementById('endDateFilter').value = '';
    document.getElementById('periodFilter').value = '';
    
    // 선택 상태 초기화
    selectedAbsenceRecords.clear();
    updateAbsenceSelection();
    
    filterAbsenceRecords();
}

// 구글 시트로 결석 데이터 내보내기
async function exportAbsenceToGoogleSheets() {
    // 선택된 기록이 있는지 확인
    if (!hasSelectedAbsenceRecords()) {
        showNotification('업로드할 결석 기록을 선택해주세요. 체크박스를 클릭하여 선택하세요.', 'warning');
        return;
    }
    
    const selectedRecords = getSelectedAbsenceRecords();
    console.log('선택된 결석 기록들:', selectedRecords);
    
    // 구글 시트 URL 입력 모달 표시 (처음 1회 입력 후 저장)
    let sheetUrl = localStorage.getItem('googleSheetsUrl');
    if (!sheetUrl) {
        sheetUrl = prompt(`구글 시트 URL을 입력하세요.\n\n선택된 ${selectedRecords.length}개의 결석 데이터가 "결석데이터" 시트의 4행부터 자동으로 입력됩니다.`);
    }
    
    if (!sheetUrl) {
        return;
    }
    
    // URL 검증
    if (!sheetUrl.includes('docs.google.com/spreadsheets')) {
        showNotification('올바른 구글 시트 URL을 입력해주세요.', 'error');
        return;
    }
    
    try {
        showNotification(`선택된 ${selectedRecords.length}개의 결석 데이터를 구글 시트로 전송 중...`, 'info');
        
        // 선택된 결석 데이터를 구글 시트 형식으로 변환
        const sheetData = convertSelectedAbsenceDataForGoogleSheets(selectedRecords);
        
        console.log('구글 시트로 전송할 데이터:', sheetData);
        console.log('📊 데이터 행 수:', sheetData.length);
        console.log('📊 각 행의 컬럼 수:', sheetData.map(row => row.length));
        
        console.log('🚀 구글 시트 전송 시작...');
        console.log('📋 전송할 데이터 구조:', {
            sheetName: '결석데이터',
            dataLength: sheetData.length,
            startRow: 4,
            action: 'updateAbsenceData',
            successContext: 'absence'
        });
        
        // 구글 시트로 데이터 전송 (시트명: "결석데이터")
        const result = await sendToGoogleSheets(sheetUrl, {
            sheetName: '결석데이터',
            data: sheetData,
            startRow: 4,
            action: 'updateAbsenceData',
            successContext: 'absence'
        });
        
        console.log('📨 전송 결과:', result);
        
        showNotification(`✅ 선택된 ${selectedRecords.length}개의 결석 데이터가 구글 시트에 성공적으로 전송되었습니다!`, 'success');
        
        // 선택 상태 초기화
        selectedAbsenceRecords.clear();
        updateAbsenceSelection();
        
    } catch (error) {
        console.error('구글 시트 전송 오류:', error);
        showNotification('구글 시트 전송 중 오류가 발생했습니다: ' + error.message, 'error');
    }
}

// 선택된 결석 데이터를 구글 시트 형식으로 변환 (4행부터 시작, 정확한 컬럼 배치)
function convertSelectedAbsenceDataForGoogleSheets(selectedRecords) {
    console.log('🔄 결석 데이터 변환 시작:', selectedRecords);
    
    // 4행부터 시작하므로 3개의 빈 행을 먼저 추가
    const rows = [[], [], []];
    
    selectedRecords.forEach((record, index) => {
        console.log(`📝 ${index + 1}번째 기록 변환:`, record);
        
        // 13개 컬럼(A~M) 배열 초기화
        const row = new Array(13).fill('');
        
        // A열(인덱스 0): 빈 열 (사용하지 않음)
        row[0] = '';
        
        // B열(인덱스 1): 학년 - 현재 데이터에 없으므로 공백 또는 기본값
        row[1] = ''; // 학년 정보가 없으므로 공백
        
        // C열(인덱스 2): 반 - 현재 데이터에 없으므로 공백 또는 기본값  
        row[2] = ''; // 반 정보가 없으므로 공백
        
        // D열(인덱스 3): 번호
        row[3] = record.student_number || record.studentNumber || '';
        
        // E열(인덱스 4): 이름
        row[4] = record.student_name || record.studentName || '';
        
        // F열(인덱스 5): 결석 사유
        row[5] = record.absence_reason || record.reason || '';
        
        // G열(인덱스 6): 부모님과 통화여부 (항상 O)
        row[6] = 'O';
        
        // H열(인덱스 7): 첨부서류 (3일 이상일 경우에만 필요)
        const days = parseInt(record.absence_days || record.days || 0);
        row[7] = days >= 3 ? '필요' : '';
        
        // I열(인덱스 8): 시작날짜
        row[8] = record.absence_start_date || record.startDate || '';
        
        // J열(인덱스 9): 끝날짜
        row[9] = record.absence_end_date || record.endDate || '';
        
        // K열(인덱스 10): 결석일수
        row[10] = days + '일';
        
        // L열(인덱스 11): 제출일 (YYYY-MM-DD 문자열 유지)
        const submittedDate = record.submission_date || record.submittedAt || record.created_at;
        if (submittedDate) {
            const d = new Date(submittedDate);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            row[11] = `${y}-${m}-${day}`;
        }
        
        // M열(인덱스 12): 보호자
        row[12] = record.parent_name || record.parentName || '';
        
        rows.push(row);
        console.log(`✅ ${index + 1}번째 행 완성:`, row);
    });
    
    console.log('🎯 최종 변환된 데이터:', rows);
    console.log('📊 총 행 수:', rows.length);
    console.log('📊 각 행의 컬럼 수:', rows.map(row => row.length));
    
    return rows;
}

// 구글 시트로 결석 데이터 전송 (4행부터 시작)
async function sendAbsenceDataToGoogleSheets(sheetUrl, data, sheetName = "결석데이터") {
    // 구글 시트 ID 추출
    const sheetId = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)?.[1];
    if (!sheetId) {
        throw new Error('구글 시트 URL에서 ID를 추출할 수 없습니다.');
    }
    
    // 기존 googlesheets.js의 sendToGoogleSheets 함수 활용
    if (typeof sendToGoogleSheets === 'function') {
        // 구글시트 연동용 데이터 형태로 변환
        const payload = {
            spreadsheetId: sheetId,
            sheetName: sheetName,
            data: data,
            startRow: 4, // 4행부터 시작
            action: 'updateAbsenceData'
        };
        
        return await sendToGoogleSheets(sheetUrl, payload);
    } else {
        // 직접 API 호출 (fallback)
        const scriptUrl = 'https://script.google.com/macros/s/AKfycbxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxX/exec';
        
        const payload = {
            spreadsheetId: sheetId,
            sheetName: sheetName,
            data: data,
            startRow: 4,
            action: 'updateAbsenceData'
        };
        
        const response = await fetch(scriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.error) {
            throw new Error(result.error);
        }
        
        return result;
    }
}

// 구글 시트 연동 도움말 표시
function showGoogleSheetsHelp() {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 700px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">
                        <i class="fas fa-question-circle mr-2" style="color: var(--toss-primary);"></i>
                        구글 시트 연동 도움말
                    </h3>
                    <p class="text-sm mb-4" style="color: var(--toss-gray-600);">
                        결석 데이터를 구글 시트에 자동으로 입력하는 방법을 안내합니다.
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
                        📋 기본 사용법
                    </h4>
                    <ol class="text-sm text-blue-700 space-y-2">
                        <li>1. 결석 기록을 체크박스로 선택</li>
                        <li>2. "구글 시트 업로드" 버튼 클릭</li>
                        <li>3. 구글 시트 URL 입력 (처음 1회만)</li>
                        <li>4. 자동으로 4행부터 데이터 입력</li>
                    </ol>
                </div>
                
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 class="font-bold text-green-800 mb-3">
                        <i class="fas fa-check-circle mr-2"></i>
                        ✅ 데이터 입력 위치
                    </h4>
                    <div class="text-sm text-green-700 space-y-1">
                        <div><strong>A열:</strong> 빈 열</div>
                        <div><strong>B열:</strong> 학년</div>
                        <div><strong>C열:</strong> 반</div>
                        <div><strong>D열:</strong> 번호</div>
                        <div><strong>E열:</strong> 이름</div>
                        <div><strong>F열:</strong> 결석 사유</div>
                        <div><strong>G열:</strong> 부모님과 통화여부</div>
                        <div><strong>H열:</strong> 첨부 서류</div>
                        <div><strong>I열:</strong> 시작 날짜</div>
                        <div><strong>J열:</strong> 끝 날짜</div>
                        <div><strong>K열:</strong> 결석 일수</div>
                        <div><strong>L열:</strong> 제출일</div>
                        <div><strong>M열:</strong> 보호자</div>
                    </div>
                </div>
                
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 class="font-bold text-yellow-800 mb-3">
                        <i class="fas fa-exclamation-triangle mr-2"></i>
                        ⚠️ 주의사항
                    </h4>
                    <ul class="text-sm text-yellow-700 space-y-2">
                        <li>• 구글 시트는 "결석데이터" 시트가 있어야 함</li>
                        <li>• 시트 공유 권한을 "편집자"로 설정</li>
                        <li>• 4행부터 데이터가 입력되므로 기존 데이터 주의</li>
                        <li>• 인터넷 연결이 안정적이어야 함</li>
                    </ul>
                </div>
            </div>
            
            <div class="flex gap-3">
                <button onclick="showDataUploadTroubleshootingModal('')" class="toss-button-secondary">
                    <i class="fas fa-tools mr-1"></i>
                    문제 해결
                </button>
                <button onclick="closeModal(this)" class="toss-button-primary">확인</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 전역 함수로 내보내기
window.renderAbsenceForm = renderAbsenceForm;
window.initializeAbsenceForm = initializeAbsenceForm;
window.loadAbsenceRecords = loadAbsenceRecords;
window.showAddAbsenceModal = showAddAbsenceModal;
window.closeAbsenceModal = closeAbsenceModal;
window.quickSelectStudent = quickSelectStudent;
window.editAbsenceRecord = editAbsenceRecord;
window.showGoogleSheetsHelp = showGoogleSheetsHelp;
window.viewAbsenceDetails = viewAbsenceDetails;
window.deleteAbsenceRecord = deleteAbsenceRecord;
window.filterAbsenceRecords = filterAbsenceRecords;
window.clearFilters = clearFilters;
window.exportAbsenceData = exportAbsenceData;
window.calculateAbsenceDaysInModal = calculateAbsenceDaysInModal;
window.toggleAllAbsenceRecords = toggleAllAbsenceRecords;
window.updateAbsenceSelection = updateAbsenceSelection;
window.getSelectedAbsenceRecords = getSelectedAbsenceRecords;
window.hasSelectedAbsenceRecords = hasSelectedAbsenceRecords;
window.updateExportButton = updateExportButton;
// 정렬 상태 추적
let sortState = {
    column: null,
    ascending: true
};

// 테이블 정렬 함수
function sortAbsenceTable(column) {
    // 같은 컬럼 클릭 시 오름차순/내림차순 토글
    if (sortState.column === column) {
        sortState.ascending = !sortState.ascending;
    } else {
        sortState.column = column;
        sortState.ascending = true;
    }
    
    filteredRecords.sort((a, b) => {
        let aVal, bVal;
        
        // 컬럼별 값 추출 (다양한 속성명 대응)
        switch(column) {
            case 'studentNumber':
                aVal = parseInt(a.student_number || a.studentNumber || 0);
                bVal = parseInt(b.student_number || b.studentNumber || 0);
                break;
            case 'studentName':
                aVal = (a.student_name || a.studentName || '').toLowerCase();
                bVal = (b.student_name || b.studentName || '').toLowerCase();
                break;
            case 'studentGender':
                aVal = (a.student_gender || a.studentGender || '').toLowerCase();
                bVal = (b.student_gender || b.studentGender || '').toLowerCase();
                break;
            case 'parentName':
                aVal = (a.parent_name || a.parentName || '').toLowerCase();
                bVal = (b.parent_name || b.parentName || '').toLowerCase();
                break;
            case 'startDate':
                aVal = new Date(a.absence_start_date || a.startDate || '1970-01-01');
                bVal = new Date(b.absence_start_date || b.startDate || '1970-01-01');
                break;
            case 'endDate':
                aVal = new Date(a.absence_end_date || a.endDate || '1970-01-01');
                bVal = new Date(b.absence_end_date || b.endDate || '1970-01-01');
                break;
            case 'days':
                aVal = parseInt(a.absence_days || a.days || 0);
                bVal = parseInt(b.absence_days || b.days || 0);
                break;
            case 'reason':
                aVal = (a.absence_reason || a.reason || '').toLowerCase();
                bVal = (b.absence_reason || b.reason || '').toLowerCase();
                break;
            case 'submittedAt':
                aVal = new Date(a.submission_date || a.submittedAt || a.created_at || '1970-01-01');
                bVal = new Date(b.submission_date || b.submittedAt || b.created_at || '1970-01-01');
                break;
            default:
                return 0;
        }
        
        let comparison = 0;
        if (aVal > bVal) {
            comparison = 1;
        } else if (aVal < bVal) {
            comparison = -1;
        }
        
        return sortState.ascending ? comparison : -comparison;
    });
    
    // 정렬 후 테이블 다시 렌더링
    renderAbsenceTable();
    
    // 헤더의 정렬 아이콘 업데이트
    updateSortIcons();
}

// 정렬 아이콘 업데이트
function updateSortIcons() {
    // 모든 정렬 아이콘을 기본 상태로 리셋
    document.querySelectorAll('.fas.fa-sort, .fas.fa-sort-up, .fas.fa-sort-down').forEach(icon => {
        icon.className = 'fas fa-sort ml-1';
    });
    
    // 현재 정렬된 컬럼의 아이콘 업데이트
    if (sortState.column) {
        const sortIcon = document.querySelector(`[onclick="sortAbsenceTable('${sortState.column}')"] i`);
        if (sortIcon) {
            sortIcon.className = sortState.ascending ? 'fas fa-sort-up ml-1' : 'fas fa-sort-down ml-1';
        }
    }
}

// 새로운 함수들 추가
window.applyQuickDateFilter = applyQuickDateFilter;
window.clearDateFilter = clearDateFilter;
window.exportAbsenceToGoogleSheets = exportAbsenceToGoogleSheets;
window.sortAbsenceTable = sortAbsenceTable;

// 전체 선택/해제 토글
function toggleAllAbsenceRecords(checkbox) {
    const isChecked = checkbox.checked;
    const absenceCheckboxes = document.querySelectorAll('.absence-checkbox');
    
    absenceCheckboxes.forEach(cb => {
        cb.checked = isChecked;
        if (isChecked) {
            selectedAbsenceRecords.add(cb.value);
        } else {
            selectedAbsenceRecords.delete(cb.value);
        }
    });
    
    updateAbsenceSelection();
}

// 개별 체크박스 선택 상태 업데이트
function updateAbsenceSelection() {
    const absenceCheckboxes = document.querySelectorAll('.absence-checkbox');
    selectedAbsenceRecords.clear();
    
    absenceCheckboxes.forEach(cb => {
        if (cb.checked) {
            selectedAbsenceRecords.add(cb.value);
        }
    });
    
    updateSelectAllCheckbox();
    updateExportButton();
}

// 전체 선택 체크박스 상태 업데이트
function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('selectAllAbsence');
    const absenceCheckboxes = document.querySelectorAll('.absence-checkbox');
    
    if (!selectAllCheckbox || absenceCheckboxes.length === 0) return;
    
    const checkedCount = document.querySelectorAll('.absence-checkbox:checked').length;
    const totalCount = absenceCheckboxes.length;
    
    if (checkedCount === 0) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
    } else if (checkedCount === totalCount) {
        selectAllCheckbox.checked = true;
        selectAllCheckbox.indeterminate = false;
    } else {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = true;
    }
}

// 선택된 결석 기록들 가져오기
function getSelectedAbsenceRecords() {
    return Array.from(selectedAbsenceRecords).map(id => 
        absenceRecords.find(record => record.id === id)
    ).filter(Boolean);
}

// 선택된 기록이 있는지 확인
function hasSelectedAbsenceRecords() {
    return selectedAbsenceRecords.size > 0;
}

// 업로드 버튼 상태 업데이트
function updateExportButton() {
    const exportBtn = document.getElementById('exportToSheetsBtn');
    const selectedCountSpan = document.getElementById('selectedCount');
    
    if (!exportBtn || !selectedCountSpan) return;
    
    const count = selectedAbsenceRecords.size;
    
    if (count > 0) {
        exportBtn.disabled = false;
        exportBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        selectedCountSpan.textContent = `(${count}개)`;
        selectedCountSpan.className = 'ml-1 text-white font-medium';
    } else {
        exportBtn.disabled = true;
        exportBtn.classList.add('opacity-50', 'cursor-not-allowed');
        selectedCountSpan.textContent = '(0개)';
        selectedCountSpan.className = 'ml-1 text-gray-300';
    }
}