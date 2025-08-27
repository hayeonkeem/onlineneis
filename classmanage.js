// 우리반 관리 시스템

// 우리반 관리 폼 렌더링
function renderClassManageForm() {
    return `
        <div class="toss-card">
            <div class="toss-card-header">
                <h2 class="toss-card-title">
                    <i class="fas fa-users mr-3" style="color: var(--toss-primary);"></i>
                    우리반 관리
                </h2>
                <p class="toss-card-subtitle">학급 정보와 학생들을 관리하세요</p>
            </div>

            <!-- 학급 정보 섹션 -->
            <div class="toss-form-section mb-8">
                <h3 class="toss-section-title">
                    <i class="fas fa-school mr-2"></i>
                    학급 정보
                </h3>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="toss-form-group">
                        <label class="toss-label" for="classGrade">학년</label>
                        <select id="classGrade" name="classGrade" class="toss-select" onchange="saveClassInfo()">
                            <option value="">선택</option>
                            <option value="1">1학년</option>
                            <option value="2">2학년</option>
                            <option value="3">3학년</option>
                            <option value="4">4학년</option>
                            <option value="5">5학년</option>
                            <option value="6">6학년</option>
                        </select>
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="classNumber">반</label>
                        <input type="number" id="classNumber" name="classNumber" 
                               class="toss-input" min="1" max="20"
                               placeholder="예: 3" onchange="saveClassInfo()">
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="teacherName">담임교사</label>
                        <input type="text" id="teacherName" name="teacherName" 
                               class="toss-input" placeholder="선생님 성함" onchange="saveClassInfo()">
                    </div>
                </div>
            </div>

            <!-- 학생 추가 섹션 -->
            <div class="toss-form-section mb-8">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="toss-section-title">
                        <i class="fas fa-user-plus mr-2"></i>
                        학생 추가
                    </h3>
                    <button onclick="showBulkAddModal()" class="toss-button-secondary text-sm">
                        <i class="fas fa-list mr-1"></i>
                        일괄 추가
                    </button>
                </div>
                
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div class="toss-form-group">
                        <label class="toss-label" for="newStudentNumber">번호</label>
                        <input type="number" id="newStudentNumber" class="toss-input" 
                               min="1" max="40" placeholder="1">
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="newStudentName">이름</label>
                        <input type="text" id="newStudentName" class="toss-input" 
                               placeholder="학생 이름">
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="newStudentGender">성별</label>
                        <select id="newStudentGender" class="toss-select">
                            <option value="남">남</option>
                            <option value="여">여</option>
                        </select>
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="newParentName">보호자 성명</label>
                        <input type="text" id="newParentName" class="toss-input" 
                               placeholder="보호자 이름">
                    </div>
                    
                    <div class="toss-form-group">
                        <label class="toss-label" for="newParentRelation">관계</label>
                        <select id="newParentRelation" class="toss-select">
                            <option value="부">부</option>
                            <option value="모">모</option>
                            <option value="조부">조부</option>
                            <option value="조모">조모</option>
                            <option value="외조부">외조부</option>
                            <option value="외조모">외조모</option>
                            <option value="기타">기타</option>
                        </select>
                    </div>
                    

                </div>
                
                <div class="flex justify-end mt-4">
                    <button onclick="addStudent()" class="toss-button-primary">
                        <i class="fas fa-plus mr-2"></i>
                        학생 추가
                    </button>
                </div>
            </div>

            <!-- 학생 목록 섹션 -->
            <div class="toss-form-section">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="toss-section-title">
                        <i class="fas fa-list mr-2"></i>
                        학생 목록 <span id="studentCount" class="text-sm text-gray-500">(0명)</span>
                    </h3>
                    <div class="flex gap-2">
                        <button onclick="exportStudentList()" class="toss-button-secondary text-sm">
                            <i class="fas fa-download mr-1"></i>
                            내보내기
                        </button>
                        <button onclick="clearAllStudents()" class="toss-button-secondary text-sm text-red-600">
                            <i class="fas fa-trash mr-1"></i>
                            전체 삭제
                        </button>
                    </div>
                </div>
                
                <div id="studentList" class="space-y-2">
                    <!-- 학생 목록이 여기에 동적으로 추가됩니다 -->
                </div>
            </div>
        </div>
    `;
}

// 학급 정보 저장
function saveClassInfo() {
    const classInfo = {
        grade: document.getElementById('classGrade').value,
        classNumber: document.getElementById('classNumber').value,
        teacherName: document.getElementById('teacherName').value,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('classInfo', JSON.stringify(classInfo));
    console.log('학급 정보 저장됨:', classInfo);
}

// 학급 정보 불러오기
function loadClassInfo() {
    const savedClassInfo = localStorage.getItem('classInfo');
    if (savedClassInfo) {
        const classInfo = JSON.parse(savedClassInfo);
        
        const gradeSelect = document.getElementById('classGrade');
        const classNumberInput = document.getElementById('classNumber');
        const teacherNameInput = document.getElementById('teacherName');
        
        if (gradeSelect) gradeSelect.value = classInfo.grade || '';
        if (classNumberInput) classNumberInput.value = classInfo.classNumber || '';
        if (teacherNameInput) teacherNameInput.value = classInfo.teacherName || '';
    }
}

// 학생 추가
function addStudent() {
    const number = document.getElementById('newStudentNumber').value;
    const name = document.getElementById('newStudentName').value.trim();
    const gender = document.getElementById('newStudentGender').value;
    const parentName = document.getElementById('newParentName').value.trim();
    const parentRelation = document.getElementById('newParentRelation').value;
    
    if (!number || !name) {
        showNotification('번호와 이름을 모두 입력해주세요.', 'warning');
        return;
    }
    
    if (!parentName) {
        showNotification('보호자 성명을 입력해주세요.', 'warning');
        return;
    }
    
    const students = getStudentList();
    
    // 중복 번호 확인
    if (students.some(student => student.number === parseInt(number))) {
        showNotification('이미 존재하는 번호입니다.', 'warning');
        return;
    }
    
    // 중복 이름 확인
    if (students.some(student => student.name === name)) {
        showNotification('이미 존재하는 이름입니다.', 'warning');
        return;
    }
    
    const newStudent = {
        id: Date.now(), // 고유 ID
        number: parseInt(number),
        name: name,
        gender: gender,
        parentName: parentName,
        parentRelation: parentRelation,
        createdAt: new Date().toISOString()
    };
    
    students.push(newStudent);
    saveStudentList(students);
    renderStudentList();
    
    // 입력 필드 초기화
    document.getElementById('newStudentNumber').value = '';
    document.getElementById('newStudentName').value = '';
    document.getElementById('newParentName').value = '';
    
    // 다음 번호 자동 설정
    const nextNumber = Math.max(...students.map(s => s.number)) + 1;
    if (nextNumber <= 40) {
        document.getElementById('newStudentNumber').value = nextNumber;
    }
    
    showNotification(`${name} 학생이 추가되었습니다.`, 'success');
}

// 학생 목록 가져오기
function getStudentList() {
    const savedStudents = localStorage.getItem('studentList');
    return savedStudents ? JSON.parse(savedStudents) : [];
}

// 학생 목록 저장
function saveStudentList(students) {
    localStorage.setItem('studentList', JSON.stringify(students));
}

// 학생 목록 렌더링
function renderStudentList() {
    const students = getStudentList();
    const studentListContainer = document.getElementById('studentList');
    const studentCountSpan = document.getElementById('studentCount');
    
    if (!studentListContainer) return;
    
    // 번호순 정렬
    students.sort((a, b) => a.number - b.number);
    
    studentCountSpan.textContent = `(${students.length}명)`;
    
    if (students.length === 0) {
        studentListContainer.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-user-plus text-3xl mb-3"></i>
                <p>아직 등록된 학생이 없습니다.</p>
                <p class="text-sm">위에서 학생을 추가해주세요.</p>
            </div>
        `;
        return;
    }
    
    studentListContainer.innerHTML = students.map(student => `
        <div class="flex items-center justify-between p-4 bg-white border rounded-xl hover:shadow-sm transition-shadow">
            <div class="flex items-center space-x-4">
                <div class="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center font-bold text-blue-700">
                    ${student.number}
                </div>
                <div class="flex-1">
                    <div class="font-medium text-gray-900">${student.name} (${student.gender})</div>
                    <div class="text-sm text-gray-500">
                        보호자: ${student.parentName || '미등록'} (${student.parentRelation || ''})
                    </div>
                </div>
            </div>
            <div class="flex items-center space-x-2">
                <button onclick="editStudent(${student.id})" class="text-gray-400 hover:text-blue-600 p-2" title="수정">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteStudent(${student.id})" class="text-gray-400 hover:text-red-600 p-2" title="삭제">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// 학생 삭제
function deleteStudent(studentId) {
    const students = getStudentList();
    const student = students.find(s => s.id === studentId);
    
    if (!student) return;
    
    if (confirm(`${student.name} 학생을 삭제하시겠습니까?`)) {
        const updatedStudents = students.filter(s => s.id !== studentId);
        saveStudentList(updatedStudents);
        renderStudentList();
        showNotification(`${student.name} 학생이 삭제되었습니다.`, 'info');
    }
}

// 학생 수정
function editStudent(studentId) {
    const students = getStudentList();
    const student = students.find(s => s.id === studentId);
    
    if (!student) return;

    // 이름 수정
    const nameInput = prompt('새 이름을 입력하세요:', student.name);
    if (nameInput === null) return; // 취소 시 종료

    // 보호자 성명 수정
    const parentInput = prompt('새 보호자 성명을 입력하세요:', student.parentName || '');
    if (parentInput === null) return; // 취소 시 종료

    const newName = (nameInput || '').trim() || student.name;
    const newParentName = (parentInput || '').trim() || (student.parentName || '');

    // 이름이 변경되는 경우에만 중복 검사
    if (newName !== student.name) {
        if (students.some(s => s.id !== studentId && s.name === newName)) {
            showNotification('이미 존재하는 이름입니다.', 'warning');
            return;
        }
        student.name = newName;
    }

    // 보호자 성명 업데이트
    if (newParentName !== (student.parentName || '')) {
        student.parentName = newParentName;
    }

    saveStudentList(students);
    renderStudentList();
    showNotification('학생 정보가 수정되었습니다.', 'success');
}

// 전체 학생 삭제
function clearAllStudents() {
    if (confirm('모든 학생 정보를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
        localStorage.removeItem('studentList');
        renderStudentList();
        showNotification('모든 학생 정보가 삭제되었습니다.', 'info');
    }
}

// 일괄 추가 모달
function showBulkAddModal() {
    const modal = document.createElement('div');
    modal.className = 'settings-overlay';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="settings-modal" style="max-width: 600px;">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h3 class="text-xl font-bold mb-2" style="color: var(--toss-gray-900);">학생 일괄 추가</h3>
                    <p class="text-sm" style="color: var(--toss-gray-600);">여러 학생을 한 번에 추가할 수 있습니다.</p>
                </div>
                <button onclick="closeModal(this)" class="text-gray-400 hover:text-gray-600 text-xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="mb-6">
                <label class="toss-label">학생 목록 입력</label>
                <textarea id="bulkStudentList" class="toss-textarea" rows="10" 
                          placeholder="형식: 번호,이름,성별,보호자성명
예시:
1,김철수,남,김대한
2,이영희,여,이민국
3,박민수,남,박세종"></textarea>
                <p class="text-sm mt-2" style="color: var(--toss-gray-600);">
                    한 줄에 하나씩, 쉼표로 구분하여 입력하세요 (번호,이름,성별,보호자성명)
                </p>
            </div>
            
            <div class="flex gap-3">
                <button onclick="processBulkAdd()" class="toss-button-primary">
                    <i class="fas fa-plus mr-2"></i>
                    일괄 추가
                </button>
                <button onclick="closeModal(this)" class="toss-button-secondary">취소</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 일괄 추가 처리
function processBulkAdd() {
    const bulkText = document.getElementById('bulkStudentList').value.trim();
    if (!bulkText) {
        showNotification('학생 목록을 입력해주세요.', 'warning');
        return;
    }
    
    const lines = bulkText.split('\n').filter(line => line.trim());
    const students = getStudentList();
    let addedCount = 0;
    let errorCount = 0;
    
    for (const line of lines) {
        const parts = line.split(',').map(part => part.trim());
        
        if (parts.length !== 4) {
            errorCount++;
            continue;
        }
        
        const [numberStr, name, gender, parentName] = parts;
        const number = parseInt(numberStr);
        
        if (isNaN(number) || !name || !['남', '여'].includes(gender) || !parentName) {
            errorCount++;
            continue;
        }
        
        // 중복 확인
        if (students.some(student => student.number === number || student.name === name)) {
            errorCount++;
            continue;
        }
        
        const newStudent = {
            id: Date.now() + addedCount, // 고유 ID
            number: number,
            name: name,
            gender: gender,
            parentName: parentName,
            parentRelation: '부모', // 기본값
            createdAt: new Date().toISOString()
        };
        
        students.push(newStudent);
        addedCount++;
    }
    
    if (addedCount > 0) {
        saveStudentList(students);
        renderStudentList();
        showNotification(`${addedCount}명의 학생이 추가되었습니다.`, 'success');
    }
    
    if (errorCount > 0) {
        showNotification(`${errorCount}개의 오류가 있었습니다. (중복 또는 형식 오류)`, 'warning');
    }
    
    // 모달 닫기
    const modal = document.querySelector('.settings-overlay');
    if (modal) {
        modal.remove();
    }
}

// 학생 목록 내보내기
function exportStudentList() {
    const students = getStudentList();
    const classInfo = JSON.parse(localStorage.getItem('classInfo') || '{}');
    
    if (students.length === 0) {
        showNotification('내보낼 학생이 없습니다.', 'warning');
        return;
    }
    
    // CSV 형식으로 변환
    const csvContent = [
        '번호,이름,성별,보호자성명,관계',
        ...students.sort((a, b) => a.number - b.number).map(s => `${s.number},${s.name},${s.gender},${s.parentName || ''},${s.parentRelation || ''}`)
    ].join('\n');
    
    // 파일 다운로드
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${classInfo.grade || ''}학년${classInfo.classNumber || ''}반_학생명단.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('학생 명단이 다운로드되었습니다.', 'success');
}

// 우리반 관리 초기화 함수
function initializeClassManage() {
    setTimeout(() => {
        loadClassInfo();
        renderStudentList();
    }, 100);
}

// 전역 함수로 내보내기
window.renderClassManageForm = renderClassManageForm;
window.initializeClassManage = initializeClassManage;
window.saveClassInfo = saveClassInfo;
window.loadClassInfo = loadClassInfo;
window.addStudent = addStudent;
window.deleteStudent = deleteStudent;
window.editStudent = editStudent;
window.clearAllStudents = clearAllStudents;
window.showBulkAddModal = showBulkAddModal;
window.processBulkAdd = processBulkAdd;
window.exportStudentList = exportStudentList;
window.getStudentList = getStudentList;