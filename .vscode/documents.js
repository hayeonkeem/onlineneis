// Document form templates and preview generators

// 대시보드 (홈 화면) Form
function getDashboardForm() {
    return renderDashboard();
}

// 우리반 관리 Form
function getClassManageForm() {
    return renderClassManageForm();
}

// 결석계 Form
function getAbsenceForm() {
    // absence.js의 renderAbsenceForm 함수 호출
    return renderAbsenceForm();
}

// 급식 정보 Form
function getMealForm() {
    // meal.js의 renderMealForm 함수 호출
    return renderMealForm();
}

// 방과후학교 지도계획서 Form
function getAfterschoolForm() {
    return `
        <div class="toss-card">
            <div class="toss-card-header">
                <h2 class="toss-card-title">방과후학교 지도계획서</h2>
                <p class="toss-card-subtitle">스마트 기능으로 빠르고 정확하게 작성하세요</p>
            </div>
            
            <form onsubmit="event.preventDefault(); generatePreview();">
                <!-- 기본 정보 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">기본 정보</div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="afterschool-school" class="toss-label">학교명 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-school" name="school" class="toss-input" required aria-required="true">
                        </div>
                        
                        <div class="form-group">
                            <label for="afterschool-program" class="toss-label">프로그램명 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-program" name="programName" class="toss-input" placeholder="예: 창의 코딩교실, 수능 수학 기출문제 풀이" required aria-required="true">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="afterschool-instructor" class="toss-label">지도교사 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-instructor" name="instructor" class="toss-input" required aria-required="true">
                        </div>
                        
                        <div class="form-group">
                            <label for="afterschool-grade" class="toss-label">대상학년 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-grade" name="targetGrade" class="toss-input" placeholder="예: 1~3학년" required aria-required="true">
                        </div>
                    </div>
                </div>

                <!-- 수업 정보 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">수업 정보</div>
                    <div class="form-row">
                        <div class="form-group form-group-checkbox">
                            <label class="toss-label">수업요일 <span style="color: var(--toss-danger);">*</span></label>
                            <div class="grid grid-cols-5 gap-3 mb-3">
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="월" onchange="updateClassDays()">
                                    <span>월</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="화" onchange="updateClassDays()">
                                    <span>화</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="수" onchange="updateClassDays()">
                                    <span>수</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="목" onchange="updateClassDays()">
                                    <span>목</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="classDays" value="금" onchange="updateClassDays()">
                                    <span>금</span>
                                </label>
                            </div>
                            <input type="hidden" id="afterschool-days" name="classDay" required>
                            <p class="text-sm" style="color: var(--toss-gray-600);">
                                <i class="fas fa-info-circle mr-1" aria-hidden="true"></i>
                                복수 선택 가능 (예: 월, 수요일 수업)
                            </p>
                        </div>
                        
                        <div class="form-group">
                            <label for="afterschool-time" class="toss-label">시간 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-time" name="classTime" class="toss-input" placeholder="예: 14:00~15:40" required aria-required="true">
                        </div>

                        <div class="form-group">
                            <label for="afterschool-location" class="toss-label">지도장소 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="afterschool-location" name="location" class="toss-input" placeholder="예: 컴퓨터실" required aria-required="true">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="afterschool-start" class="toss-label">수업 시작일 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="date" id="afterschool-start" name="startDate" class="toss-input" required aria-required="true" onchange="calculateTotalSessions()">
                        </div>
                        
                        <div class="form-group">
                            <label for="afterschool-end" class="toss-label">수업 종료일 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="date" id="afterschool-end" name="endDate" class="toss-input" required aria-required="true" onchange="calculateTotalSessions()">
                        </div>
                        
                        <div class="form-group">
                            <label for="afterschool-sessions" class="toss-label">총 차시 수 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="number" id="afterschool-sessions" name="totalSessions" class="toss-input" min="1" max="50" placeholder="예: 16" required aria-required="true" onchange="generateSessionsFromCount()">
                            <p class="text-sm" style="color: var(--toss-gray-600); margin-top: 4px;">
                                <i class="fas fa-calculator mr-1" aria-hidden="true"></i>
                                자동 계산되거나 직접 입력 가능
                            </p>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="afterschool-materials" class="toss-label">사용교재</label>
                        <input type="text" id="afterschool-materials" name="materials" class="toss-input" placeholder="교재명을 입력하세요">
                    </div>
                </div>

                <!-- 프로그램 내용 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">프로그램 내용</div>
                    <div class="form-group">
                        <div class="flex items-center justify-between mb-3">
                            <label for="afterschool-overview" class="toss-label">
                                프로그램 개요 <span style="color: var(--toss-danger);">*</span>
                            </label>
                            <button type="button" onclick="generateWithAI('afterschool')" class="smart-btn" title="프로그램 정보를 바탕으로 스마트하게 내용을 생성합니다">
                                <i class="fas fa-sparkles icon"></i>
                                스마트 생성
                            </button>
                        </div>
                        <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                            <p class="text-sm" style="color: var(--toss-primary-dark);">
                                <i class="fas fa-lightbulb mr-2" aria-hidden="true"></i>
                                프로그램명과 대상학년을 먼저 입력하시면 더 정확한 내용이 생성됩니다.
                            </p>
                        </div>
                        <textarea id="afterschool-overview" name="overview" class="toss-textarea" placeholder="프로그램의 목표와 내용을 입력하세요" required aria-required="true" style="min-height: 140px;"></textarea>
                    </div>
                </div>

                <!-- 차시별 계획 섹션 -->
                <div class="form-section">
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <div class="form-section-title">차시별 세부 계획</div>
                            <p class="text-sm mt-2" style="color: var(--toss-gray-600);">각 차시별 주제와 세부 내용을 관리하세요</p>
                        </div>
                        <button type="button" onclick="autoGenerateSessions()" class="smart-btn" title="프로그램 정보를 바탕으로 체계적인 차시별 계획을 생성합니다">
                            <i class="fas fa-sparkles icon"></i>
                            스마트 생성
                        </button>
                    </div>
                    
                    <div class="flex gap-3 mb-6">
                        <button type="button" onclick="addSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-plus mr-1"></i>차시 추가
                        </button>
                        <button type="button" onclick="removeSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-minus mr-1"></i>차시 삭제
                        </button>
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                        <p class="text-sm" style="color: var(--toss-primary-dark);">
                            <i class="fas fa-info-circle mr-2" aria-hidden="true"></i>
                            프로그램명, 수업기간, 수업요일을 입력하시면 차시별 주제와 세부내용이 자동 생성됩니다.
                        </p>
                    </div>
                    
                    <div id="sessionPlans" class="space-y-6">
                        <!-- 차시별 계획이 여기에 동적으로 추가됩니다 -->
                    </div>
                </div>

                <div class="flex gap-4 pt-8 border-t" style="border-color: var(--toss-gray-200);">
                    <button type="submit" class="toss-button-primary">
                        <i class="fas fa-file-text mr-2" aria-hidden="true"></i>
                        문서 생성하기
                    </button>
                    <button type="button" onclick="uploadToGoogleSheets()" class="toss-button-google">
                        <i class="fab fa-google mr-2" aria-hidden="true"></i>
                        구글 시트 업로드
                    </button>
                    <button type="button" onclick="changeGoogleSheetsUrl()" class="toss-button-secondary">
                        <i class="fas fa-link mr-2" aria-hidden="true"></i>
                        링크 변경
                    </button>
                    <button type="button" onclick="clearSavedData()" class="toss-button-secondary">
                        <i class="fas fa-redo mr-2" aria-hidden="true"></i>
                        입력 초기화
                    </button>
                </div>
            </form>
        </div>
    `;
}

// 봉사활동확인서 Form
function getVolunteerForm() {
    return `
        <div class="toss-card-header">
            <h2 class="toss-card-title">
                <i class="fas fa-hands-helping mr-2" style="color: var(--toss-primary);" aria-hidden="true"></i>봉사활동확인서
            </h2>
            <p class="toss-card-subtitle">봉사활동 내용을 입력하여 확인서를 작성하세요</p>
        </div>
        
        <form onsubmit="event.preventDefault(); generatePreview();">
            <!-- 학생 정보 섹션 -->
            <div class="form-section">
                <div class="form-section-title">학생 정보</div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="volunteer-student" class="toss-label">학생성명 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="text" id="volunteer-student" name="studentName" class="toss-input" required aria-required="true">
                    </div>
                    
                    <div class="form-group">
                        <label for="volunteer-school" class="toss-label">학교명 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="text" id="volunteer-school" name="school" class="toss-input" required aria-required="true">
                    </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="volunteer-grade" class="toss-label">학년/반 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="text" id="volunteer-grade" name="grade" class="toss-input" placeholder="예: 2학년 1반" required aria-required="true">
                    </div>
                    
                    <div class="form-group">
                        <label for="volunteer-birth" class="toss-label">생년월일</label>
                        <input type="date" id="volunteer-birth" name="birthDate" class="toss-input">
                    </div>
                </div>
            </div>

            <!-- 봉사활동 정보 섹션 -->
            <div class="form-section">
                <div class="form-section-title">봉사활동 정보</div>
                <div class="form-group">
                    <label for="volunteer-activity" class="toss-label">활동명 <span style="color: var(--toss-danger);">*</span></label>
                    <input type="text" id="volunteer-activity" name="activityName" class="toss-input" required aria-required="true">
                </div>
                
                <div class="form-group">
                    <label for="volunteer-organization" class="toss-label">봉사기관 <span style="color: var(--toss-danger);">*</span></label>
                    <input type="text" id="volunteer-organization" name="organization" class="toss-input" required aria-required="true">
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="volunteer-start" class="toss-label">활동 시작일시 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="datetime-local" id="volunteer-start" name="startDateTime" class="toss-input" required aria-required="true">
                    </div>
                    
                    <div class="form-group">
                        <label for="volunteer-end" class="toss-label">활동 종료일시 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="datetime-local" id="volunteer-end" name="endDateTime" class="toss-input" required aria-required="true">
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="volunteer-hours" class="toss-label">봉사시간 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="number" id="volunteer-hours" name="hours" class="toss-input" min="0" step="0.5" placeholder="시간" required aria-required="true">
                    </div>
                    
                    <div class="form-group">
                        <label for="volunteer-location" class="toss-label">활동장소 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="text" id="volunteer-location" name="location" class="toss-input" required aria-required="true">
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="volunteer-content" class="toss-label">활동내용 <span style="color: var(--toss-danger);">*</span></label>
                    <textarea id="volunteer-content" name="content" class="toss-textarea" placeholder="봉사활동의 구체적인 내용을 입력하세요" required aria-required="true"></textarea>
                </div>
            </div>

            <!-- 담당자 정보 섹션 -->
            <div class="form-section">
                <div class="form-section-title">담당자 정보</div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="volunteer-supervisor" class="toss-label">담당자명 <span style="color: var(--toss-danger);">*</span></label>
                        <input type="text" id="volunteer-supervisor" name="supervisor" class="toss-input" required aria-required="true">
                    </div>
                    
                    <div class="form-group">
                        <label for="volunteer-phone" class="toss-label">연락처</label>
                        <input type="tel" id="volunteer-phone" name="phone" class="toss-input" placeholder="010-1234-5678">
                    </div>
                </div>
            </div>

            <div class="flex gap-4 pt-8 border-t" style="border-color: var(--toss-gray-200);">
                <button type="submit" class="toss-button-primary">
                    <i class="fas fa-file-text mr-2" aria-hidden="true"></i>
                    문서 생성하기
                </button>
                <button type="button" onclick="clearSavedData()" class="toss-button-secondary">
                    <i class="fas fa-redo mr-2" aria-hidden="true"></i>
                    입력 초기화
                </button>
            </div>
        </form>
    `;
}

// 창체동아리 활동 계획서 Form
function getCreativeClubForm() {
    return `
        <div class="toss-card">
            <div class="toss-card-header">
                <h2 class="toss-card-title">창체동아리 활동 계획서</h2>
                <p class="toss-card-subtitle">창의적 체험활동 동아리 활동 계획을 체계적으로 작성하세요</p>
            </div>
            
            <form onsubmit="event.preventDefault(); generateCreativeClubPreview();">
                <!-- 기본 정보 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">기본 정보</div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="creative-school" class="toss-label">학교명 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="creative-school" name="school" class="toss-input" required aria-required="true">
                        </div>
                        
                        <div class="form-group">
                            <label for="creative-club" class="toss-label">동아리명 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="creative-club" name="clubName" class="toss-input" placeholder="예: 사이언스코어2" required aria-required="true">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="creative-teacher" class="toss-label">담당교사명 <span style="color: var(--toss-danger);">*</span></label>
                            <input type="text" id="creative-teacher" name="teacher" class="toss-input" required aria-required="true">
                        </div>
                        
                        <div class="form-group">
                            <label for="creative-coTeacher" class="toss-label">협력강사명</label>
                            <input type="text" id="creative-coTeacher" name="coTeacher" class="toss-input" placeholder="해당시 기재">
                        </div>
                    </div>
                </div>

                <!-- 활동 목표 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">활동 목표</div>
                    <div class="form-group">
                        <div class="flex items-center justify-between mb-3">
                            <label for="creative-goal" class="toss-label">
                                활동목표 <span style="color: var(--toss-danger);">*</span>
                            </label>
                            <button type="button" onclick="generateWithAI('creative')" class="smart-btn" title="동아리 정보를 바탕으로 스마트하게 활동 목표를 생성합니다">
                                <i class="fas fa-sparkles icon"></i>
                                스마트 생성
                            </button>
                        </div>
                        <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                            <p class="text-sm" style="color: var(--toss-primary-dark);">
                                <i class="fas fa-lightbulb mr-2" aria-hidden="true"></i>
                                동아리명과 활동 내용을 먼저 입력하시면 더 정확한 활동 목표가 생성됩니다.
                            </p>
                        </div>
                        <textarea id="creative-goal" name="goal" class="toss-textarea" placeholder="동아리 활동의 목표와 기대 효과를 입력하세요" required aria-required="true" style="min-height: 120px;"></textarea>
                    </div>
                </div>

                <!-- 동아리 구성 섹션 -->
                <div class="form-section">
                    <div class="form-section-title">동아리 구성</div>
                    <div class="form-row">
                        <div class="form-group form-group-checkbox">
                            <label class="toss-label">동아리 구성 학년 <span style="color: var(--toss-danger);">*</span></label>
                            <div class="grid grid-cols-3 gap-3 mb-3">
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="gradeLevels" value="1학년" onchange="updateGradeLevels()">
                                    <span>1학년</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="gradeLevels" value="2학년" onchange="updateGradeLevels()">
                                    <span>2학년</span>
                                </label>
                                <label class="toss-checkbox-item">
                                    <input type="checkbox" name="gradeLevels" value="3학년" onchange="updateGradeLevels()">
                                    <span>3학년</span>
                                </label>
                            </div>
                            <input type="hidden" id="creative-gradeLevels" name="gradeLevels" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="creative-grade1" class="toss-label">1학년 인원</label>
                            <input type="number" id="creative-grade1" name="grade1Count" class="toss-input" min="0" max="50" placeholder="0">
                        </div>
                        
                        <div class="form-group">
                            <label for="creative-grade2" class="toss-label">2학년 인원</label>
                            <input type="number" id="creative-grade2" name="grade2Count" class="toss-input" min="0" max="50" placeholder="0">
                        </div>
                        
                        <div class="form-group">
                            <label for="creative-grade3" class="toss-label">3학년 인원</label>
                            <input type="number" id="creative-grade3" name="grade3Count" class="toss-input" min="0" max="50" placeholder="0">
                        </div>
                    </div>
                </div>

                <!-- 활동 계획 섹션 -->
                <div class="form-section">
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <div class="form-section-title">활동 계획</div>
                            <p class="text-sm mt-2" style="color: var(--toss-gray-600);">학기별 활동 계획을 체계적으로 작성하세요</p>
                        </div>
                        <button type="button" onclick="autoGenerateCreativeClubSessions()" class="smart-btn" title="동아리 정보를 바탕으로 체계적인 활동 계획을 생성합니다">
                            <i class="fas fa-sparkles icon"></i>
                            스마트 생성
                        </button>
                    </div>
                    
                    <div class="flex gap-3 mb-6">
                        <button type="button" onclick="addCreativeSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-plus mr-1"></i>활동 추가
                        </button>
                        <button type="button" onclick="removeCreativeSession()" class="toss-button-secondary text-sm">
                            <i class="fas fa-minus mr-1"></i>활동 삭제
                        </button>
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6" style="background: var(--toss-blue-50); border-color: var(--toss-primary-light);">
                        <p class="text-sm" style="color: var(--toss-primary-dark);">
                            <i class="fas fa-info-circle mr-2" aria-hidden="true"></i>
                            동아리명, 활동 목표, 학기 정보를 입력하시면 체계적인 활동 계획이 자동 생성됩니다.
                        </p>
                    </div>
                    
                    <div id="creativeSessionPlans" class="space-y-6">
                        <!-- 활동 계획이 여기에 동적으로 추가됩니다 -->
                    </div>
                </div>

                <div class="flex gap-4 pt-8 border-t" style="border-color: var(--toss-gray-200);">
                    <button type="submit" class="toss-button-primary">
                        <i class="fas fa-file-text mr-2" aria-hidden="true"></i>
                        문서 생성하기
                    </button>
                    <button type="button" onclick="uploadCreativeClubToGoogleSheets()" class="toss-button-google">
                        <i class="fab fa-google mr-2" aria-hidden="true"></i>
                        구글 시트 업로드
                    </button>
                    <button type="button" onclick="changeCreativeClubGoogleSheetsUrl()" class="toss-button-secondary">
                        <i class="fas fa-link mr-1"></i>
                        링크 변경
                    </button>
                    <button type="button" onclick="clearCreativeClubSavedData()" class="toss-button-secondary">
                        <i class="fas fa-redo mr-1"></i>
                        입력 초기화
                    </button>
                </div>
            </form>
        </div>
    `;
}

// 결석계 미리보기 생성
function generateAbsencePreview(data) {
    const startDate = formatDate(data.startDate);
    const endDate = formatDate(data.endDate);
    const days = calculateDays(data.startDate, data.endDate);
    
    return `
        <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 10px;">결 석 계</h1>
        </div>
        
        <div style="margin-bottom: 30px;">
            <p style="margin-bottom: 20px;">
                <strong>${data.school || '[학교명]'}</strong> 교장선생님께
            </p>
            
            <table style="width: 100%; margin-bottom: 20px;">
                <tr>
                    <td style="width: 120px; padding: 8px 0; font-weight: bold;">학생성명</td>
                    <td style="padding: 8px 0;">${data.studentName || '[학생명]'}</td>
                    <td style="width: 120px; padding: 8px 0; font-weight: bold;">학년/반</td>
                    <td style="padding: 8px 0;">${data.class || '[학년/반]'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">보호자명</td>
                    <td style="padding: 8px 0;">${data.parentName || '[보호자명]'}</td>
                    <td style="padding: 8px 0; font-weight: bold;">결석일수</td>
                    <td style="padding: 8px 0;">${days}일</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">결석기간</td>
                    <td colspan="3" style="padding: 8px 0;">${startDate} ~ ${endDate}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">결석사유</td>
                    <td colspan="3" style="padding: 8px 0;">${data.reason || '[사유]'}</td>
                </tr>
            </table>
            
            ${data.detailReason ? `
                <div style="margin-bottom: 20px;">
                    <strong>세부 사유:</strong>
                    <p style="margin-top: 10px; line-height: 1.6; padding: 15px; background-color: #f8f9fa; border-radius: 4px;">${data.detailReason}</p>
                </div>
            ` : ''}
            
            <p style="margin-bottom: 30px;">
                위와 같이 결석하오니 양해하여 주시기 바랍니다.
            </p>
        </div>
        
        <div style="text-align: right; margin-top: 50px;">
            <p style="margin-bottom: 10px;">${new Date().getFullYear()}년 ${new Date().getMonth() + 1}월 ${new Date().getDate()}일</p>
            <p style="margin-bottom: 30px;">보호자: ${data.parentName || '[보호자명]'} (인)</p>
        </div>
    `;
}

// 방과후학교 지도계획서 미리보기 생성
function generateAfterschoolPreview(data) {
    const startDate = formatDate(data.startDate);
    const endDate = formatDate(data.endDate);
    
    // 차시별 계획 테이블 생성
    let sessionTableHTML = '';
    const sessionElements = document.querySelectorAll('.session-plan');
    
    if (sessionElements.length > 0) {
        sessionTableHTML = `
            <h3 style="font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 15px;">차시별 세부 계획</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <thead>
                    <tr>
                        <th style="border: 1px solid #ddd; padding: 10px; background-color: #f8f9fa; text-align: center; width: 60px;">차시</th>
                        <th style="border: 1px solid #ddd; padding: 10px; background-color: #f8f9fa; text-align: center; width: 100px;">날짜</th>
                        <th style="border: 1px solid #ddd; padding: 10px; background-color: #f8f9fa; text-align: center;">학습 주제</th>
                        <th style="border: 1px solid #ddd; padding: 10px; background-color: #f8f9fa; text-align: center;">세부 내용</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        sessionElements.forEach((element, index) => {
            const sessionDate = element.querySelector(`input[name="sessionDate_${index + 1}"]`)?.value || '';
            const topic = element.querySelector(`input[name="topic_${index + 1}"]`)?.value || '';
            const content = element.querySelector(`textarea[name="sessionContent_${index + 1}"]`)?.value || '';
            
            sessionTableHTML += `
                <tr>
                    <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${index + 1}</td>
                    <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${formatDate(sessionDate)}</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">${topic}</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">${content}</td>
                </tr>
            `;
        });
        
        sessionTableHTML += `
                </tbody>
            </table>
        `;
    }
    
    return `
        <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 10px;">방과후학교 지도계획서</h1>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold; width: 120px;">학교명</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.school || '[학교명]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold; width: 120px;">프로그램명</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.programName || '[프로그램명]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">지도교사</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.instructor || '[지도교사]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">대상학년</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.targetGrade || '[대상학년]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">수업요일</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.classDay || '[요일]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">시간</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.classTime || '[시간]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">수업기간</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${startDate} ~ ${endDate}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">지도장소</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.location || '[장소]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">사용교재</td>
                <td colspan="3" style="border: 1px solid #ddd; padding: 12px;">${data.materials || '[교재명]'}</td>
            </tr>
        </table>
        
        <div style="margin-bottom: 30px;">
            <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 15px;">프로그램 개요</h3>
            <div style="padding: 15px; border: 1px solid #ddd; border-radius: 4px; line-height: 1.6; background-color: #f8f9fa;">
                ${data.overview ? data.overview.replace(/\n/g, '<br>') : '[프로그램 개요를 입력하세요]'}
            </div>
        </div>
        
        ${sessionTableHTML}
        
        <div style="text-align: right; margin-top: 50px;">
            <p style="margin-bottom: 10px;">${new Date().getFullYear()}년 ${new Date().getMonth() + 1}월 ${new Date().getDate()}일</p>
            <p>지도교사: ${data.instructor || '[지도교사]'} (인)</p>
        </div>
    `;
}

// 봉사활동확인서 미리보기 생성
function generateVolunteerPreview(data) {
    const startDateTime = new Date(data.startDateTime);
    const endDateTime = new Date(data.endDateTime);
    
    return `
        <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 10px;">봉사활동확인서</h1>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold; width: 120px;">학생성명</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.studentName || '[학생명]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold; width: 120px;">학교명</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.school || '[학교명]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">학년/반</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.grade || '[학년/반]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">생년월일</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.birthDate ? formatDate(data.birthDate) : '[생년월일]'}</td>
            </tr>
        </table>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold; width: 120px;">활동명</td>
                <td colspan="3" style="border: 1px solid #ddd; padding: 12px;">${data.activityName || '[활동명]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">봉사기관</td>
                <td colspan="3" style="border: 1px solid #ddd; padding: 12px;">${data.organization || '[봉사기관]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">활동일시</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.startDateTime ? startDateTime.toLocaleString('ko-KR') : '[시작일시]'}</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">~</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.endDateTime ? endDateTime.toLocaleString('ko-KR') : '[종료일시]'}</td>
            </tr>
            <tr>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">봉사시간</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.hours || '[시간]'}시간</td>
                <td style="border: 1px solid #ddd; padding: 12px; background-color: #f8f9fa; font-weight: bold;">활동장소</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${data.location || '[장소]'}</td>
            </tr>
        </table>
        
        <div style="margin-bottom: 30px;">
            <h3 style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">활동내용</h3>
            <div style="border: 1px solid #ddd; padding: 15px; min-height: 120px; line-height: 1.6; background-color: #f8f9fa;">
                ${data.content ? data.content.replace(/\n/g, '<br>') : '[활동내용을 입력하세요]'}
            </div>
        </div>
        
        <div style="margin-bottom: 30px;">
            <p>위 학생의 봉사활동 내용이 사실임을 확인합니다.</p>
        </div>
        
        <div style="text-align: right; margin-top: 50px;">
            <p style="margin-bottom: 20px;">${new Date().getFullYear()}년 ${new Date().getMonth() + 1}월 ${new Date().getDate()}일</p>
            <table style="margin-left: auto;">
                <tr>
                    <td style="padding: 5px 20px; font-weight: bold;">담당자:</td>
                    <td style="padding: 5px 20px; border-bottom: 1px solid #000; min-width: 120px; text-align: center;">${data.supervisor || '[담당자명]'}</td>
                    <td style="padding: 5px;">(인)</td>
                </tr>
                ${data.phone ? `
                <tr>
                    <td style="padding: 5px 20px; font-weight: bold;">연락처:</td>
                    <td style="padding: 5px 20px; text-align: center;">${data.phone}</td>
                    <td style="padding: 5px;"></td>
                </tr>
                ` : ''}
            </table>
            <p style="margin-top: 20px; font-size: 18px; font-weight: bold;">${data.organization || '[봉사기관]'}</p>
        </div>
    `;
}