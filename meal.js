// 급식 정보 관리 시스템 (NEIS Open API)

// 급식 정보 폼 렌더링
function renderMealForm() {
    return `
        <div class="toss-card">
            <div class="toss-card-header">
                <h2 class="toss-card-title">
                    <i class="fas fa-utensils mr-3" style="color: var(--toss-primary);"></i>
                    급식 정보 & 학사일정
                </h2>
                <p class="toss-card-subtitle">NEIS Open API를 통한 실시간 학교 정보</p>
            </div>

            <!-- 학교 정보 설정 섹션 -->
            <div class="toss-form-section mb-6">
                <h3 class="toss-section-title">
                    <i class="fas fa-school mr-2"></i>
                    학교 정보 설정
                </h3>
                <div class="grid md:grid-cols-3 gap-4">
                    <div class="toss-form-group">
                        <label class="toss-label" for="mealAtptCode">시도교육청코드</label>
                        <input type="text" id="mealAtptCode" class="toss-input" 
                               value="K10" placeholder="예: K10 (경기도)" onchange="saveMealSettings()">
                    </div>
                    <div class="toss-form-group">
                        <label class="toss-label" for="mealSchulCode">표준학교코드</label>
                        <input type="text" id="mealSchulCode" class="toss-input" 
                               value="7801152" placeholder="예: 7801152" onchange="saveMealSettings()">
                    </div>
                    <div class="toss-form-group">
                        <label class="toss-label" for="mealDate">조회 날짜</label>
                        <input type="date" id="mealDate" class="toss-input" onchange="loadMealInfo()">
                    </div>
                </div>
                <div class="mt-4 text-sm text-gray-600">
                    <p><i class="fas fa-info-circle mr-1"></i> 
                    시도교육청코드와 표준학교코드는 NEIS Open API 문서에서 확인할 수 있습니다.</p>
                </div>
            </div>

            <!-- 급식 정보 조회 버튼 -->
            <div class="text-center mb-6">
                <button onclick="loadMealInfo()" class="toss-button-primary">
                    <i class="fas fa-search mr-2"></i>
                    급식 정보 조회
                </button>
                <button onclick="loadWeeklyMeal()" class="toss-button-secondary ml-3">
                    <i class="fas fa-calendar-week mr-2"></i>
                    주간 급식표
                </button>
                <button onclick="loadSchoolSchedule()" class="toss-button-secondary ml-3">
                    <i class="fas fa-calendar-day mr-2"></i>
                    학사일정
                </button>
                <button onclick="showRealApiModal()" class="toss-button-secondary ml-3">
                    <i class="fas fa-link mr-2"></i>
                    실제 API 사용
                </button>
            </div>

            <!-- 급식 정보 표시 영역 -->
            <div id="mealInfoContainer">
                <div class="text-center py-8 text-gray-500">
                    <i class="fas fa-utensils text-4xl mb-4"></i>
                    <p class="text-lg font-medium mb-2">급식 정보를 조회해보세요</p>
                    <p class="text-sm">날짜를 선택하고 조회 버튼을 클릭하세요</p>
                </div>
            </div>

            <!-- 주간 급식표 -->
            <div id="weeklyMealContainer" class="hidden">
                <h3 class="toss-section-title mb-4">
                    <i class="fas fa-calendar-alt mr-2"></i>
                    주간 급식표
                </h3>
                <div id="weeklyMealContent">
                    <!-- 주간 급식표가 여기에 표시됩니다 -->
                </div>
            </div>
        </div>
    `;
}

// 급식 정보 로드 (단일 날짜)
async function loadMealInfo() {
    const atptCode = document.getElementById('mealAtptCode').value || 'K10';
    const schulCode = document.getElementById('mealSchulCode').value || '7801152';
    const mealDate = document.getElementById('mealDate').value;
    
    if (!mealDate) {
        showNotification('날짜를 선택해주세요.', 'warning');
        return;
    }
    
    const container = document.getElementById('mealInfoContainer');
    container.innerHTML = `
        <div class="text-center py-8">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-2 text-gray-600">급식 정보를 불러오는 중...</p>
        </div>
    `;
    
    try {
        const formattedDate = mealDate.replace(/-/g, '');
        
        // 실제 API 호출 시도 (더 적극적으로)
        let mealData = await tryMultipleApiMethods(atptCode, schulCode, formattedDate);
        
        if (mealData && mealData.length > 0) {
            displayMealInfo(mealData, mealDate);
            showNotification('🎉 실제 급식 정보를 성공적으로 불러왔습니다!', 'success');
        } else {
            // API 실패 시에도 더 나은 안내와 함께 샘플 데이터 표시
            const sampleMealData = generateSampleMealData(mealDate);
            displayMealInfo(sampleMealData, mealDate);
            
            // 더 적극적인 CORS 해결 안내
            setTimeout(() => {
                showNotification('⚠️ CORS 제한으로 샘플 데이터를 표시중입니다. "실제 API 사용" 버튼을 클릭하여 실제 데이터를 확인하세요.', 'info');
            }, 1000);
        }
        
    } catch (error) {
        console.error('급식 정보 로드 오류:', error);
        const sampleMealData = generateSampleMealData(mealDate);
        displayMealInfo(sampleMealData, mealDate);
        showNotification('샘플 데이터를 표시합니다. 실제 API 사용 버튼을 클릭하세요.', 'info');
    }
}

// 여러 방법으로 API 호출 시도
async function tryMultipleApiMethods(atptCode, schulCode, formattedDate) {
    const apiKey = '7eded48503ac4dd2b2e964754c227898';
    const baseParams = `KEY=${apiKey}&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schulCode}&MLSV_YMD=${formattedDate}`;
    
    // 시도할 URL 목록 (우선순위별)
    const urls = [
        // 1. 직접 HTTPS 호출
        `https://open.neis.go.kr/hub/mealServiceDietInfo?${baseParams}`,
        // 2. 공개 CORS 프록시들
        `https://api.allorigins.win/raw?url=${encodeURIComponent('https://open.neis.go.kr/hub/mealServiceDietInfo?' + baseParams)}`,
        `https://corsproxy.io/?${encodeURIComponent('https://open.neis.go.kr/hub/mealServiceDietInfo?' + baseParams)}`,
        `https://cors-anywhere.herokuapp.com/https://open.neis.go.kr/hub/mealServiceDietInfo?${baseParams}`,
    ];
    
    for (let i = 0; i < urls.length; i++) {
        try {
            console.log(`${i + 1}번째 방법 시도: ${urls[i]}`);
            
            const response = await fetch(urls[i], {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                // 첫 번째는 기본, 나머지는 no-cors 시도
                mode: i === 0 ? 'cors' : 'cors'
            });
            
            if (response.ok) {
                const data = await response.json();
                console.log(`${i + 1}번째 방법 성공!`, data);
                
                if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
                    return parseNeisMealData(data.mealServiceDietInfo[1].row);
                }
            }
        } catch (error) {
            console.log(`${i + 1}번째 방법 실패:`, error.message);
            continue;
        }
    }
    
    return null; // 모든 방법 실패
}

// CORS 우회 정보 표시
function showCorsWorkaroundInfo(atptCode, schulCode, formattedDate) {
    const apiUrl = `https://open.neis.go.kr/hub/mealServiceDietInfo?KEY=7eded48503ac4dd2b2e964754c227898&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schulCode}&MLSV_YMD=${formattedDate}`;
    
    console.log('🍽️ NEIS API 자동 호출 실패');
    console.log('📋 API URL:', apiUrl);
    console.log('💡 해결 방법:');
    console.log('  1. 브라우저 확장프로그램 설치: CORS Unblock');
    console.log('  2. "실제 API 사용" 버튼으로 수동 입력');
    console.log('  3. 프록시 서버 활용');
    
    // 페이지에 안내 표시
    const container = document.getElementById('mealInfoContainer');
    const existingContent = container.innerHTML;
    
    container.innerHTML = existingContent + `
        <div class="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
            <div class="flex items-center mb-2">
                <i class="fas fa-info-circle text-yellow-600 mr-2"></i>
                <span class="font-medium text-yellow-800">실제 급식 정보 사용 방법</span>
            </div>
            <p class="text-sm text-yellow-700 mb-3">
                현재 샘플 데이터를 표시하고 있습니다. 실제 급식 정보를 보려면:
            </p>
            <div class="flex gap-2">
                <button onclick="showRealApiModal()" class="px-3 py-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded text-sm font-medium transition-colors">
                    실제 API 사용하기
                </button>
                <button onclick="window.open('${apiUrl}', '_blank')" class="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded text-sm font-medium transition-colors">
                    API 직접 확인
                </button>
            </div>
        </div>
    `;
}

// 샘플 급식 데이터 생성 (학교별 맞춤)
function generateSampleMealData(date) {
    const dayOfWeek = new Date(date).getDay();
    
    // 주말은 급식 없음
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        return [];
    }
    
    const meals = [
        {
            mealType: '중식', 
            menu: ['현미밥', '된장찌개', '불고기', '숙주나물', '김치', '과일'],
            calories: '650.5kcal'
        }
    ];
    
    // 요일별로 다른 메뉴 생성 (실제 학교 급식 스타일)
    if (dayOfWeek === 1) { // 월요일
        meals[0].menu = ['기장밥', '미역국', '닭다리구이', '시금치나물', '김치', '방울토마토'];
        meals[0].calories = '672.3kcal';
    } else if (dayOfWeek === 2) { // 화요일
        meals[0].menu = ['흰밥', '육개장', '생선까스', '오이무침', '김치', '요거트'];
        meals[0].calories = '695.8kcal';
    } else if (dayOfWeek === 3) { // 수요일
        meals[0].menu = ['보리밥', '순두부찌개', '제육볶음', '콩나물무침', '깍두기', '우유'];
        meals[0].calories = '684.2kcal';
    } else if (dayOfWeek === 4) { // 목요일
        meals[0].menu = ['현미밥', '감자탕', '고등어구이', '무생채', '김치', '바나나'];
        meals[0].calories = '659.7kcal';
    } else if (dayOfWeek === 5) { // 금요일
        meals[0].menu = ['차조밥', '콩나물국', '돈까스', '도라지무침', '김치', '딸기'];
        meals[0].calories = '703.1kcal';
    }
    
    return meals;
}

// 급식 정보 표시
function displayMealInfo(mealData, date) {
    const container = document.getElementById('mealInfoContainer');
    const formattedDate = new Date(date).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    });
    
    if (mealData.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 text-gray-500">
                <i class="fas fa-calendar-times text-4xl mb-4"></i>
                <h3 class="text-lg font-medium mb-2">급식이 없는 날입니다</h3>
                <p class="text-sm">주말이나 공휴일에는 급식이 제공되지 않습니다.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="mb-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold text-gray-900">${formattedDate} 급식표</h3>
                <div class="text-sm text-gray-500">
                    <i class="fas fa-info-circle mr-1"></i>
                    샘플 데이터 (실제 API 사용 시 실시간 정보)
                </div>
            </div>
            
            ${mealData.length === 1 ? `
                <!-- 단일 급식 표시 (점심만) -->
                <div class="bg-white border-2 border-orange-200 rounded-2xl p-8">
                    <div class="text-center mb-6">
                        <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                            <i class="fas fa-utensils text-3xl text-white"></i>
                        </div>
                        <h4 class="text-2xl font-bold text-gray-900 mb-2">${mealData[0].mealType}</h4>
                        <p class="text-lg text-orange-600 font-semibold">${mealData[0].calories}</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-4">
                        ${mealData[0].menu.map((item, index) => `
                            <div class="flex items-center p-3 bg-orange-50 rounded-xl border border-orange-100">
                                <div class="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center mr-3">
                                    <span class="text-sm font-bold text-orange-700">${index + 1}</span>
                                </div>
                                <span class="text-gray-800 font-medium">${item}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : `
                <!-- 다중 급식 표시 -->
                <div class="grid md:grid-cols-${mealData.length} gap-6">
                    ${mealData.map(meal => `
                        <div class="bg-white border-2 border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div class="text-center mb-4">
                                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center">
                                    <i class="fas fa-utensils text-2xl text-orange-600"></i>
                                </div>
                                <h4 class="text-lg font-bold text-gray-900">${meal.mealType}</h4>
                                <p class="text-sm text-orange-600 font-medium">${meal.calories}</p>
                            </div>
                            <div class="space-y-2">
                                ${meal.menu.map(item => `
                                    <div class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                                        <span class="text-gray-700">${item}</span>
                                        <i class="fas fa-check text-green-500 text-sm"></i>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}
        </div>
        
        <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div class="flex items-center mb-2">
                <i class="fas fa-info-circle text-blue-600 mr-2"></i>
                <span class="font-medium text-blue-800">급식 정보</span>
            </div>
            <p class="text-sm text-blue-700">
                총 칼로리: <strong>${mealData[0]?.calories || '정보없음'}</strong>
                &nbsp;·&nbsp; 학교코드: ${document.getElementById('mealSchulCode')?.value || '7801152'}
                &nbsp;·&nbsp; 균형잡힌 영양소로 구성된 건강한 식단
            </p>
        </div>
        
        <div class="flex gap-3 mt-6">
            <button onclick="printMealInfo()" class="toss-button-secondary">
                <i class="fas fa-print mr-2"></i>
                인쇄하기
            </button>
            <button onclick="exportMealToPDF()" class="toss-button-secondary">
                <i class="fas fa-file-pdf mr-2"></i>
                PDF 다운로드
            </button>
            <button onclick="shareMealInfo()" class="toss-button-secondary">
                <i class="fas fa-share mr-2"></i>
                공유하기
            </button>
        </div>
    `;
}

// 주간 급식표 로드
async function loadWeeklyMeal() {
    const container = document.getElementById('weeklyMealContainer');
    const content = document.getElementById('weeklyMealContent');
    
    container.classList.remove('hidden');
    content.innerHTML = `
        <div class="text-center py-8">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-2 text-gray-600">주간 급식표를 불러오는 중...</p>
        </div>
    `;
    
    try {
        // 현재 주의 월요일부터 금요일까지 생성
        const today = new Date();
        const currentDay = today.getDay();
        const monday = new Date(today);
        monday.setDate(today.getDate() - currentDay + 1);
        
        const weeklyMeals = [];
        for (let i = 0; i < 5; i++) {
            const date = new Date(monday);
            date.setDate(monday.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];
            const mealData = generateSampleMealData(dateStr);
            weeklyMeals.push({
                date: dateStr,
                dayName: ['월', '화', '수', '목', '금'][i],
                meals: mealData
            });
        }
        
        displayWeeklyMeal(weeklyMeals);
        
    } catch (error) {
        console.error('주간 급식표 로드 오류:', error);
        content.innerHTML = `
            <div class="text-center py-8 text-red-500">
                <i class="fas fa-exclamation-triangle text-3xl mb-3"></i>
                <p>주간 급식표를 불러올 수 없습니다.</p>
            </div>
        `;
    }
}

// 주간 급식표 표시
function displayWeeklyMeal(weeklyMeals) {
    const content = document.getElementById('weeklyMealContent');
    
    content.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-lg">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">구분</th>
                        ${weeklyMeals.map(day => `
                            <th class="px-4 py-3 text-center text-sm font-medium text-gray-700 border-b">
                                ${day.dayName}요일<br>
                                <span class="text-xs text-gray-500">${formatDateShort(day.date)}</span>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${['조식', '중식', '석식'].map(mealType => `
                        <tr class="hover:bg-gray-50">
                            <td class="px-4 py-4 font-medium text-gray-900 border-b bg-gray-50">${mealType}</td>
                            ${weeklyMeals.map(day => {
                                const meal = day.meals.find(m => m.mealType === mealType);
                                return `
                                    <td class="px-4 py-4 border-b">
                                        <div class="space-y-1">
                                            ${meal ? meal.menu.map(item => `
                                                <div class="text-sm text-gray-700">${item}</div>
                                            `).join('') : '<div class="text-sm text-gray-400">정보 없음</div>'}
                                        </div>
                                        ${meal ? `<div class="text-xs text-orange-600 mt-2 font-medium">${meal.calories}</div>` : ''}
                                    </td>
                                `;
                            }).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        
        <div class="flex justify-center mt-6 gap-3">
            <button onclick="printWeeklyMeal()" class="toss-button-secondary">
                <i class="fas fa-print mr-2"></i>
                주간급식표 인쇄
            </button>
            <button onclick="exportWeeklyMealToPDF()" class="toss-button-secondary">
                <i class="fas fa-file-pdf mr-2"></i>
                PDF 다운로드
            </button>
        </div>
    `;
}

// 날짜 형식 변환
function formatDateShort(dateStr) {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
}

// 급식 설정 저장
function saveMealSettings() {
    const settings = {
        atptCode: document.getElementById('mealAtptCode').value,
        schulCode: document.getElementById('mealSchulCode').value
    };
    localStorage.setItem('mealSettings', JSON.stringify(settings));
}

// 급식 설정 로드
function loadMealSettings() {
    const settings = JSON.parse(localStorage.getItem('mealSettings') || '{}');
    if (settings.atptCode) document.getElementById('mealAtptCode').value = settings.atptCode;
    if (settings.schulCode) document.getElementById('mealSchulCode').value = settings.schulCode;
    
    // 오늘 날짜로 기본 설정
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('mealDate').value = today;
}

// 급식 정보 인쇄
function printMealInfo() {
    const printContent = document.getElementById('mealInfoContainer').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>급식 정보</title>
                <style>
                    body { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif; }
                    .bg-blue-50 { display: none; }
                    button { display: none; }
                </style>
            </head>
            <body>
                <h1 style="text-align: center; margin-bottom: 30px;">급식 정보</h1>
                ${printContent}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// PDF 내보내기
function exportMealToPDF() {
    showNotification('PDF 다운로드 기능을 준비 중입니다.', 'info');
}

// 주간 급식표 인쇄
function printWeeklyMeal() {
    const printContent = document.getElementById('weeklyMealContent').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>주간 급식표</title>
                <style>
                    body { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #ddd; padding: 8px; }
                    th { background-color: #f5f5f5; }
                    button { display: none; }
                </style>
            </head>
            <body>
                <h1 style="text-align: center; margin-bottom: 30px;">주간 급식표</h1>
                ${printContent}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// 주간 급식표 PDF 내보내기
function exportWeeklyMealToPDF() {
    showNotification('주간급식표 PDF 다운로드 기능을 준비 중입니다.', 'info');
}

// 실제 API 사용 모달 표시
function showRealApiModal() {
    const atptCode = document.getElementById('mealAtptCode').value || 'K10';
    const schulCode = document.getElementById('mealSchulCode').value || '7801152';
    const mealDate = document.getElementById('mealDate').value || new Date().toISOString().split('T')[0];
    const formattedDate = mealDate.replace(/-/g, '');
    
    const mealApiUrl = `https://open.neis.go.kr/hub/mealServiceDietInfo?KEY=7eded48503ac4dd2b2e964754c227898&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schulCode}&MLSV_YMD=${formattedDate}`;
    const scheduleApiUrl = `https://open.neis.go.kr/hub/SchoolSchedule?KEY=7eded48503ac4dd2b2e964754c227898&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schulCode}&AA_YMD=${formattedDate}`;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-bold text-gray-900">실제 NEIS API 사용</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div class="space-y-6">
                    <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                        <div class="flex items-center mb-2">
                            <i class="fas fa-exclamation-triangle text-yellow-600 mr-2"></i>
                            <span class="font-medium text-yellow-800">CORS 문제 안내</span>
                        </div>
                        <p class="text-sm text-yellow-700">
                            브라우저의 CORS 정책으로 인해 직접 API 호출이 제한됩니다. 아래 방법 중 하나를 선택하세요.
                        </p>
                    </div>
                    
                    <div class="space-y-4">
                        <div class="border border-gray-200 rounded-xl p-4">
                            <h4 class="font-medium text-gray-900 mb-2">
                                <i class="fas fa-puzzle-piece text-blue-600 mr-2"></i>
                                방법 1: 브라우저 확장프로그램 사용
                            </h4>
                            <p class="text-sm text-gray-600 mb-3">
                                Chrome 웹스토어에서 "CORS Unblock" 또는 "Allow CORS" 확장프로그램을 설치하고 활성화한 후 새로고침하세요.
                            </p>
                            <button onclick="window.open('https://chrome.google.com/webstore/search/cors%20unblock', '_blank')" 
                                    class="text-sm text-blue-600 hover:underline">
                                확장프로그램 설치하기 →
                            </button>
                        </div>
                        
                        <div class="border border-gray-200 rounded-xl p-4">
                            <h4 class="font-medium text-gray-900 mb-2">
                                <i class="fas fa-link text-green-600 mr-2"></i>
                                방법 2: 프록시 서버 사용
                            </h4>
                            <p class="text-sm text-gray-600 mb-3">
                                아래 프록시 URL을 사용하여 API를 호출할 수 있습니다.
                            </p>
                            <div class="bg-gray-50 rounded-lg p-3 text-sm font-mono text-gray-700 mb-3 break-all">
                                https://cors-anywhere.herokuapp.com/${apiUrl}
                            </div>
                            <button onclick="tryProxyApi('${apiUrl}')" class="toss-button-secondary text-sm">
                                프록시로 시도하기
                            </button>
                        </div>
                        
                        <div class="border border-gray-200 rounded-xl p-4">
                            <h4 class="font-medium text-gray-900 mb-2">
                                <i class="fas fa-edit text-orange-600 mr-2"></i>
                                방법 3: 수동 데이터 입력
                            </h4>
                            <p class="text-sm text-gray-600 mb-3">
                                API URL을 직접 브라우저에서 열어 데이터를 복사한 후 아래에 붙여넣으세요.
                            </p>
                            <div class="space-y-3">
                                <div class="flex gap-2">
                                    <button onclick="window.open('${mealApiUrl}', '_blank')" class="toss-button-secondary text-sm flex-1">
                                        <i class="fas fa-utensils mr-1"></i>
                                        급식 API 열기
                                    </button>
                                    <button onclick="window.open('${scheduleApiUrl}', '_blank')" class="toss-button-secondary text-sm flex-1">
                                        <i class="fas fa-calendar mr-1"></i>
                                        학사일정 API 열기
                                    </button>
                                </div>
                                <textarea id="manualApiData" class="w-full p-3 border border-gray-300 rounded-lg text-sm" 
                                          rows="6" placeholder="여기에 API 응답 JSON을 붙여넣으세요... (급식 정보 또는 학사일정)"></textarea>
                                <button onclick="parseManualApiData()" class="toss-button-primary text-sm w-full">
                                    <i class="fas fa-magic mr-1"></i>
                                    데이터 적용하기
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 프록시 API 시도
async function tryProxyApi(originalUrl) {
    try {
        const proxyUrl = `https://cors-anywhere.herokuapp.com/${originalUrl}`;
        showNotification('프록시 서버를 통해 API를 호출하는 중...', 'info');
        
        const response = await fetch(proxyUrl);
        const data = await response.json();
        
        if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
            const mealData = parseNeisMealData(data.mealServiceDietInfo[1].row);
            const mealDate = document.getElementById('mealDate').value;
            displayMealInfo(mealData, mealDate);
            showNotification('실제 급식 정보를 성공적으로 불러왔습니다!', 'success');
            
            // 모달 닫기
            document.querySelector('.fixed.inset-0').remove();
        } else {
            throw new Error('급식 정보를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('프록시 API 오류:', error);
        showNotification('프록시 서버를 통한 API 호출에 실패했습니다. 다른 방법을 시도해보세요.', 'error');
    }
}

// 수동 API 데이터 파싱
function parseManualApiData() {
    const jsonText = document.getElementById('manualApiData').value.trim();
    
    if (!jsonText) {
        showNotification('API 응답 데이터를 입력해주세요.', 'warning');
        return;
    }
    
    try {
        const data = JSON.parse(jsonText);
        
        // 급식 정보 파싱
        if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
            const mealData = parseNeisMealData(data.mealServiceDietInfo[1].row);
            const mealDate = document.getElementById('mealDate').value;
            displayMealInfo(mealData, mealDate);
            showNotification('실제 급식 정보를 성공적으로 적용했습니다! 🍽️', 'success');
            
            // 모달 닫기
            document.querySelector('.fixed.inset-0').remove();
            return;
        }
        
        // 학사일정 파싱
        if (data.SchoolSchedule && data.SchoolSchedule[1] && data.SchoolSchedule[1].row) {
            const scheduleData = data.SchoolSchedule[1].row;
            const targetDate = document.getElementById('mealDate').value;
            displaySchoolSchedule(scheduleData, targetDate);
            showNotification('실제 학사일정을 성공적으로 적용했습니다! 📅', 'success');
            
            // 모달 닫기
            document.querySelector('.fixed.inset-0').remove();
            return;
        }
        
        throw new Error('지원하는 NEIS API 응답 형식이 아닙니다.');
        
    } catch (error) {
        console.error('JSON 파싱 오류:', error);
        showNotification('올바른 JSON 형식이 아니거나 지원하지 않는 NEIS API 응답입니다.', 'error');
    }
}

// NEIS API 응답 데이터를 우리 형식으로 변환 (Python 버전 기반)
function parseNeisMealData(neisData) {
    console.log('NEIS 데이터 파싱 시작:', neisData);
    
    const meals = [];
    const mealTypeMap = {
        '1': '조식',
        '2': '중식', 
        '3': '석식'
    };
    
    // 급식 타입별로 그룹화
    const groupedMeals = {};
    neisData.forEach(meal => {
        const mealCode = meal.MMEAL_SC_CODE;
        const mealType = mealTypeMap[mealCode] || meal.MMEAL_SC_NM;
        
        if (!groupedMeals[mealType]) {
            groupedMeals[mealType] = [];
        }
        groupedMeals[mealType].push(meal);
    });
    
    // Python 코드처럼 조식, 중식, 석식 순서로 처리
    ['조식', '중식', '석식'].forEach(mealType => {
        if (groupedMeals[mealType] && groupedMeals[mealType].length > 0) {
            const meal = groupedMeals[mealType][0]; // 첫 번째 데이터 사용
            
            if (meal.DDISH_NM) {
                // Python 코드처럼 메뉴 정리
                let menuText = meal.DDISH_NM.replace(/<br\/>/g, '\n');
                
                // 숫자, 특수문자 제거 (Python 로직 적용)
                const charactersToRemove = "1234567890./-*()";
                for (let char of charactersToRemove) {
                    menuText = menuText.replaceAll(char, '');
                }
                
                // 알레르기 정보 제거 및 메뉴 분리
                const menuItems = menuText
                    .split('\n')
                    .map(item => item.trim())
                    .filter(item => item && item.length > 0)
                    .map(item => item.replace(/\([^)]*\)/g, '').trim())
                    .filter(item => item);
                
                if (menuItems.length > 0) {
                    meals.push({
                        mealType: mealType,
                        menu: menuItems,
                        calories: meal.CAL_INFO || '정보없음',
                        originalData: meal // 디버깅용
                    });
                }
            }
        }
    });
    
    console.log('파싱된 급식 데이터:', meals);
    
    // 급식이 없는 경우
    if (meals.length === 0) {
        console.log('급식 데이터 없음');
        return [];
    }
    
    return meals;
}

// 학사일정 조회 (Python 코드 기반)
async function loadSchoolSchedule() {
    const atptCode = document.getElementById('mealAtptCode').value || 'K10';
    const schulCode = document.getElementById('mealSchulCode').value || '7801152';
    const targetDate = document.getElementById('mealDate').value;
    
    if (!targetDate) {
        showNotification('날짜를 선택해주세요.', 'warning');
        return;
    }
    
    const container = document.getElementById('mealInfoContainer');
    container.innerHTML = `
        <div class="text-center py-8">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            <p class="mt-2 text-gray-600">학사일정을 불러오는 중...</p>
        </div>
    `;
    
    try {
        const formattedDate = targetDate.replace(/-/g, '');
        const scheduleData = await trySchoolScheduleApi(atptCode, schulCode, formattedDate);
        
        if (scheduleData && scheduleData.length > 0) {
            displaySchoolSchedule(scheduleData, targetDate);
            showNotification('학사일정을 성공적으로 불러왔습니다! 📅', 'success');
        } else {
            displayNoSchedule(targetDate);
        }
        
    } catch (error) {
        console.error('학사일정 로드 오류:', error);
        displayNoSchedule(targetDate);
    }
}

// 학사일정 API 호출
async function trySchoolScheduleApi(atptCode, schulCode, formattedDate) {
    const apiKey = '7eded48503ac4dd2b2e964754c227898';
    const baseParams = `KEY=${apiKey}&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=${atptCode}&SD_SCHUL_CODE=${schulCode}&AA_YMD=${formattedDate}`;
    
    const urls = [
        `https://open.neis.go.kr/hub/SchoolSchedule?${baseParams}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent('https://open.neis.go.kr/hub/SchoolSchedule?' + baseParams)}`,
        `https://corsproxy.io/?${encodeURIComponent('https://open.neis.go.kr/hub/SchoolSchedule?' + baseParams)}`,
    ];
    
    for (let i = 0; i < urls.length; i++) {
        try {
            const response = await fetch(urls[i]);
            if (response.ok) {
                const data = await response.json();
                if (data.SchoolSchedule && data.SchoolSchedule[1] && data.SchoolSchedule[1].row) {
                    return data.SchoolSchedule[1].row;
                }
            }
        } catch (error) {
            console.log(`학사일정 ${i + 1}번째 방법 실패:`, error.message);
            continue;
        }
    }
    
    return null;
}

// 학사일정 표시
function displaySchoolSchedule(scheduleData, targetDate) {
    const container = document.getElementById('mealInfoContainer');
    const formattedDate = new Date(targetDate).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
    
    container.innerHTML = `
        <div class="mb-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold text-gray-900">${formattedDate} 학사일정</h3>
                <div class="text-sm text-gray-500">
                    <i class="fas fa-calendar-check mr-1"></i>
                    총 ${scheduleData.length}개 일정
                </div>
            </div>
            
            <div class="space-y-4">
                ${scheduleData.map((schedule, index) => `
                    <div class="bg-white border-2 border-green-200 rounded-2xl p-6">
                        <div class="flex items-start">
                            <div class="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                <span class="text-white font-bold">${index + 1}</span>
                            </div>
                            <div class="flex-1">
                                <h4 class="text-lg font-bold text-gray-900 mb-2">${schedule.EVENT_NM}</h4>
                                ${schedule.EVENT_CNTNT ? `
                                    <p class="text-gray-600 mb-2">${schedule.EVENT_CNTNT}</p>
                                ` : ''}
                                <div class="flex items-center text-sm text-gray-500">
                                    <i class="fas fa-calendar mr-2"></i>
                                    <span>학사일정</span>
                                    ${schedule.SBTR_DD_SC_NM ? `
                                        <span class="ml-4">
                                            <i class="fas fa-tag mr-1"></i>
                                            ${schedule.SBTR_DD_SC_NM}
                                        </span>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="flex gap-3 mt-6">
            <button onclick="printScheduleInfo()" class="toss-button-secondary">
                <i class="fas fa-print mr-2"></i>
                인쇄하기
            </button>
            <button onclick="loadMealInfo()" class="toss-button-secondary">
                <i class="fas fa-utensils mr-2"></i>
                급식 정보 보기
            </button>
        </div>
    `;
}

// 일정이 없을 때 표시
function displayNoSchedule(targetDate) {
    const container = document.getElementById('mealInfoContainer');
    const formattedDate = new Date(targetDate).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    });
    
    container.innerHTML = `
        <div class="text-center py-12">
            <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                <i class="fas fa-calendar text-3xl text-gray-500"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">${formattedDate}</h3>
            <p class="text-gray-600 mb-6">오늘은 특별한 학사일정이 없습니다.</p>
            <button onclick="loadMealInfo()" class="toss-button-primary">
                <i class="fas fa-utensils mr-2"></i>
                급식 정보 보기
            </button>
        </div>
    `;
}

// 학사일정 인쇄
function printScheduleInfo() {
    const printContent = document.getElementById('mealInfoContainer').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>학사일정</title>
                <style>
                    body { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif; }
                    button { display: none; }
                </style>
            </head>
            <body>
                <h1 style="text-align: center; margin-bottom: 30px;">학사일정</h1>
                ${printContent}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// 급식 정보 공유
function shareMealInfo() {
    if (navigator.share) {
        navigator.share({
            title: '급식 정보',
            text: '오늘의 급식 메뉴를 확인해보세요!',
            url: window.location.href
        });
    } else {
        // 링크 복사 기능
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('링크가 클립보드에 복사되었습니다.', 'success');
        });
    }
}

// 급식 관리 폼 초기화
function initializeMealForm() {
    setTimeout(() => {
        loadMealSettings();
    }, 100);
}

// 전역 함수로 내보내기
window.renderMealForm = renderMealForm;
window.initializeMealForm = initializeMealForm;
window.loadMealInfo = loadMealInfo;
window.loadWeeklyMeal = loadWeeklyMeal;
window.loadSchoolSchedule = loadSchoolSchedule;
window.saveMealSettings = saveMealSettings;
window.printMealInfo = printMealInfo;
window.printScheduleInfo = printScheduleInfo;
window.exportMealToPDF = exportMealToPDF;
window.shareMealInfo = shareMealInfo;
window.printWeeklyMeal = printWeeklyMeal;
window.exportWeeklyMealToPDF = exportWeeklyMealToPDF;
window.showRealApiModal = showRealApiModal;
window.tryProxyApi = tryProxyApi;
window.parseManualApiData = parseManualApiData;