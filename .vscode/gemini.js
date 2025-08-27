// Gemini AI integration for content generation

async function generateWithAI(documentType) {
    const apiKey = window.settings.geminiApiKey;
    
    if (!apiKey) {
        showNotification('Gemini API Key가 설정되지 않았습니다. 설정에서 API Key를 입력해주세요.', 'warning');
        openSettings();
        return;
    }
    
    // 폼 데이터 유효성 검사
    const form = document.querySelector('#documentForm form');
    if (!form) {
        showNotification('폼을 찾을 수 없습니다.', 'error');
        return;
    }
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 방과후학교 프로그램의 경우 필수 정보 확인
    if (documentType === 'afterschool') {
        if (!data.programName) {
            showNotification('프로그램명을 먼저 입력해주세요.', 'warning');
            document.getElementById('afterschool-program')?.focus();
            return;
        }
        if (!data.targetGrade) {
            showNotification('대상학년을 먼저 입력해주세요.', 'warning');
            document.getElementById('afterschool-grade')?.focus();
            return;
        }
    }
    
    // AI 버튼 상태 변경
    const aiButton = document.querySelector('.ai-generate-btn');
    setAIButtonLoading(aiButton, true);
    
    // 진행률 표시기 추가
    const progressDiv = document.createElement('div');
    progressDiv.className = 'progress-indicator';
    progressDiv.innerHTML = `
        <div class="spinner"></div>
        <span>스마트 생성 중입니다...</span>
    `;
    const overviewField = document.getElementById('afterschool-overview');
    if (overviewField) {
        overviewField.parentNode.insertBefore(progressDiv, overviewField);
    }
    
    showNotification('스마트 기능이 내용을 생성 중입니다...', 'info');
    
    try {
        let prompt = '';
        
        if (documentType === 'afterschool') {
            prompt = generateAfterschoolPrompt(data);
        } else if (documentType === 'creative') {
            prompt = generateCreativeClubPrompt(data);
        }
        
        const response = await callGeminiAPI(apiKey, prompt);
        
        if (response) {
            applyAIGeneratedContent(documentType, response);
            showNotification('스마트 생성이 완료되었습니다!', 'success');
        }
    } catch (error) {
        console.error('AI generation error:', error);
        let errorMsg = 'AI 생성 중 오류가 발생했습니다.';
        
        if (error.message.includes('API request failed: 400')) {
            errorMsg = 'API 키가 올바르지 않거나 요청 형식에 문제가 있습니다.';
        } else if (error.message.includes('API request failed: 429')) {
            errorMsg = 'API 사용 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
        } else if (error.message.includes('API request failed: 403')) {
            errorMsg = 'API 키 접근 권한이 없습니다. API 키를 확인해주세요.';
        }
        
        showNotification(errorMsg, 'error');
    } finally {
        // 진행률 표시기 제거
        const progressDiv = document.querySelector('.progress-indicator');
        if (progressDiv) {
            progressDiv.remove();
        }
        
        // AI 버튼 상태 복원
        setAIButtonLoading(aiButton, false);
    }
}

// 방과후학교 지도계획서용 프롬프트 생성 (개선된 버전)
function generateAfterschoolPrompt(data) {
    // 프로그램별 특성화된 프롬프트 활용
    return generateAdvancedAfterschoolPrompt(data);
}

// 창체동아리 활동 계획서용 프롬프트 생성 (개선된 버전)
function generateCreativeClubPrompt(data) {
    return `
당신은 경험이 풍부한 교육전문가입니다. 창체동아리 활동 계획서를 작성해주세요.

## 실제 창체동아리 활동 계획서 예시들:

**예시 1 - 공예 동아리:**
"공예 동아리는 학생들이 자신의 손으로 다양한 재료를 사용하여 손재주를 키우고, 창의적인 사고력을 발달시키는 동아리입니다."

**예시 2 - 문학 동아리:**
"문학 동아리는 학생들이 자신의 생각과 감정을 표현하고, 문학적 감각을 키우며, 다양한 작품들을 분석하고 토론하는 동아리입니다."

**예시 3 - 체육 동아리:**
"체육 동아리는 학생들이 운동을 통해 신체적 건강을 유지하고, 팀워크를 형성하며, 체력과 기술을 향상시키는 동아리입니다."

**예시 4 - 과학 동아리:**
"과학 동아리는 학생들이 자연과학 분야에 대한 호기심을 가지고, 실험을 통해 지식을 습득하고, 창의적인 사고력을 발달시키는 동아리입니다."

## 프로그램 정보:
- 프로그램명: ${data.programName || '미정'}
- 대상학년: ${data.targetGrade || '미정'}
- 수업요일: ${data.classDay || '미정'}
- 수업시간: ${data.classTime || '미정'}
- 수업기간: ${data.startDate || '미정'} ~ ${data.endDate || '미정'}
- 지도장소: ${data.location || '미정'}
- 사용교재: ${data.materials || '미정'}

## 작성 지침:
위 예시들의 패턴을 학습하여, 다음과 같이 작성해주세요:

**프로그램 목표를 정확히 2줄로 작성:**
- 첫 번째 줄: 프로그램의 핵심 목표 (구체적이고 실현 가능한 내용)
- 두 번째 줄: 기대되는 학습 효과 ("~할 수 있도록", "~을 목표로 한다" 표현 사용)

**출력 형식:**
- 마크다운 서식 없이 순수 텍스트로만 작성
- 각 줄 앞에 "- " 기호 추가
- 간결하고 명확한 두 줄로 완성
`;
}

// Gemini API 호출
async function callGeminiAPI(apiKey, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
    
    const requestBody = {
        contents: [{
            parts: [{
                text: prompt
            }]
        }],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
        },
        safetySettings: [
            {
                category: "HARM_CATEGORY_HARASSMENT",
                threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
                category: "HARM_CATEGORY_HATE_SPEECH", 
                threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
                category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
                category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
        ]
    };
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.candidates && result.candidates.length > 0) {
            return result.candidates[0].content.parts[0].text;
        } else {
            throw new Error('No content generated');
        }
    } catch (error) {
        console.error('Gemini API Error:', error);
        throw error;
    }
}

// AI 생성 내용 적용
function applyAIGeneratedContent(documentType, content) {
    if (documentType === 'afterschool') {
        const overviewTextarea = document.getElementById('afterschool-overview');
        if (overviewTextarea) {
            // 기존 내용이 있다면 확인 후 교체
            if (overviewTextarea.value.trim()) {
                if (!confirm('기존 내용을 AI 생성 내용으로 교체하시겠습니까?')) {
                    return;
                }
            }
            
            // AI 생성 내용 정리
            const cleanContent = cleanAIGeneratedContent(content);
            overviewTextarea.value = cleanContent;
            
            // 내용이 업데이트되었음을 시각적으로 표시
            overviewTextarea.style.backgroundColor = '#E8F5E8';
            setTimeout(() => {
                overviewTextarea.style.backgroundColor = '';
            }, 2000);
        }
    }
}

// AI 생성 내용 정리 함수
function cleanAIGeneratedContent(content) {
    // 마크다운 서식 제거 및 내용 정리
    let cleaned = content
        // 마크다운 헤더 제거 (###, **, 등)
        .replace(/#{1,6}\s*/g, '')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        
        // 기존 대시 기호 제거 (중복 방지)
        .replace(/^-\s*/gm, '')
        .replace(/^\*\s*/gm, '')
        
        // 불필요한 라벨 제거
        .replace(/프로그램명:.*?\n/g, '')
        .replace(/대상학년:.*?\n/g, '')
        .replace(/수업요일:.*?\n/g, '')
        .replace(/수업시간:.*?\n/g, '')
        .replace(/수업기간:.*?\n/g, '')
        .replace(/지도장소:.*?\n/g, '')
        .replace(/사용교재:.*?\n/g, '')
        .replace(/프로그램 목표:?\s*/g, '')
        
        // 다중 줄바꿈을 단일 줄바꿈으로
        .replace(/\n\s*\n/g, '\n')
        .trim();
    
    // 문장을 분리하고 두 줄로 정리
    const sentences = cleaned.split(/[.!?。]/).filter(s => s.trim().length > 10);
    
    if (sentences.length >= 2) {
        // 첫 두 문장을 사용하여 두 줄로 구성
        let line1 = sentences[0].trim();
        let line2 = sentences[1].trim();
        
        // 문장 끝에 마침표가 없으면 추가
        if (!line1.endsWith('.') && !line1.endsWith('다') && !line1.endsWith('니다')) {
            line1 += '.';
        }
        if (!line2.endsWith('.') && !line2.endsWith('다') && !line2.endsWith('니다')) {
            line2 += '.';
        }
        
        return `- ${line1}\n- ${line2}`;
    } else if (sentences.length === 1) {
        // 한 문장이 너무 길면 적절히 분할
        const longSentence = sentences[0].trim();
        const midPoint = Math.floor(longSentence.length / 2);
        const splitPoint = longSentence.indexOf(' ', midPoint);
        
        if (splitPoint > 0) {
            let line1 = longSentence.substring(0, splitPoint).trim();
            let line2 = longSentence.substring(splitPoint).trim();
            
            if (!line1.endsWith('.') && !line1.endsWith('다') && !line1.endsWith('니다')) {
                line1 += '.';
            }
            if (!line2.endsWith('.') && !line2.endsWith('다') && !line2.endsWith('니다')) {
                line2 += '.';
            }
            
            return `- ${line1}\n- ${line2}`;
        } else {
            return `- ${longSentence}`;
        }
    }
    
    // 기본 처리: 내용을 두 줄로 나누기
    const words = cleaned.split(' ');
    const midPoint = Math.floor(words.length / 2);
    const line1 = words.slice(0, midPoint).join(' ');
    const line2 = words.slice(midPoint).join(' ');
    
    return `- ${line1}\n- ${line2}`;
}

// 스마트 버튼 로딩 상태 관리
function setAIButtonLoading(button, isLoading) {
    if (!button) return;
    
    if (isLoading) {
        button.disabled = true;
        button.classList.add('smart-generating');
        const icon = button.querySelector('.icon');
        if (icon) {
            icon.className = 'fas fa-spinner fa-spin icon';
        }
        const textNode = button.childNodes[button.childNodes.length - 1];
        if (textNode && textNode.nodeType === 3) {
            textNode.textContent = '생성 중...';
        }
    } else {
        button.disabled = false;
        button.classList.remove('smart-generating');
        const icon = button.querySelector('.icon');
        if (icon) {
            icon.className = 'fas fa-sparkles icon';
        }
        const textNode = button.childNodes[button.childNodes.length - 1];
        if (textNode && textNode.nodeType === 3) {
            textNode.textContent = '스마트 생성';
        }
    }
}

// 퓨샷 러닝 기반 AI 프롬프트 생성 (실제 교육현장 예시 학습)
function generateAdvancedAfterschoolPrompt(data) {
    return `
당신은 경험이 풍부한 교육전문가입니다. 방과후학교 프로그램 개요를 작성해주세요.

## 실제 방과후학교 프로그램 개요 예시들:

**예시 1 - 수학 프로그램:**
"공통수학1의 기본적인 개념 및 정리를 알고 기본문제를 스스로 해결할 수 있도록 연습하는 수업"

**예시 2 - 과학 프로그램:**
"[정보통 : 정확하게 보고 푸는 통합과학]은 통합과학 1에 대한 기본적인 개념을 알고 있는 학생을 대상으로 통합과학 1 기출문제 2, 3점 문제풀이를 통해 빈출 개념을 확인하고, 자료 해석 능력을 향상시키는 강좌입니다."

**예시 3 - 국어 프로그램:**
"문학 작품을 스스로 분석하며 문학에 대한 감을 익히고, 다양한 갈래별 기출된 대표 작품들을 하나씩 깊이 있게 분석합니다."

**예시 4 - 화학 프로그램:**
"수능 최저 등급 대비를 위한 화학Ⅰ기출의 유형별 문제 풀이를 진행한다. 준킬러, 킬러 유형의 풀이 방법을 연구하며 시간 단축 및 등급 향상을 목표로 한다."

## 프로그램 정보:
- 프로그램명: ${data.programName || '미정'}
- 대상학년: ${data.targetGrade || '미정'}
- 수업요일: ${data.classDay || '미정'}
- 수업시간: ${data.classTime || '미정'}
- 수업기간: ${data.startDate || '미정'} ~ ${data.endDate || '미정'}
- 지도장소: ${data.location || '미정'}
- 사용교재: ${data.materials || '미정'}

## 작성 지침:
위 예시들의 패턴을 학습하여, 다음과 같이 작성해주세요:

**프로그램 목표를 정확히 2줄로 작성:**
- 첫 번째 줄: 프로그램의 핵심 목표 (구체적이고 실현 가능한 내용)
- 두 번째 줄: 기대되는 학습 효과 ("~할 수 있도록", "~을 목표로 한다" 표현 사용)

**출력 형식:**
- 마크다운 서식 없이 순수 텍스트로만 작성
- 각 줄 앞에 "- " 기호 추가
- 간결하고 명확한 두 줄로 완성
`;
}

// 전역 함수 등록
window.generateWithAI = generateWithAI;