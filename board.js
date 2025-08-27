// 게시판 기능 구현
let currentBoardView = 'list'; // 'list', 'write', 'view', 'edit'
let currentPostId = null;

// 게시판 선택 시 호출되는 함수
function selectBoardDocument() {
    // 메뉴 활성화
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.menu-item').classList.add('active');
    
    // 게시판 목록 표시
    loadBoardList();
}

// 게시판 목록 로드
function loadBoardList() {
    currentBoardView = 'list';
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    
    const boardHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-bullhorn mr-3" style="color: var(--toss-primary);"></i>
                            교무실 게시판
                        </h2>
                        <p class="toss-card-subtitle">교사들의 소통 공간입니다</p>
                    </div>
                    <button onclick="showWriteForm()" class="toss-button-primary">
                        <i class="fas fa-plus mr-2"></i>글쓰기
                    </button>
                </div>
            </div>
            
            <!-- 검색 및 필터 -->
            <div class="flex gap-4 mb-6">
                <div class="flex-1">
                    <input type="text" id="boardSearch" 
                           class="toss-input" 
                           placeholder="제목 또는 내용으로 검색..."
                           onkeypress="if(event.key==='Enter') searchBoardPosts()">
                </div>
                <button onclick="searchBoardPosts()" class="toss-button-secondary">
                    <i class="fas fa-search mr-2"></i>검색
                </button>
            </div>
            
            <!-- 게시글 목록 -->
            <div class="space-y-4">
                ${posts.length === 0 ? `
                    <div class="text-center py-12 text-gray-500">
                        <i class="fas fa-inbox text-4xl mb-4"></i>
                        <p>아직 게시글이 없습니다.</p>
                        <p class="text-sm mt-2">첫 번째 게시글을 작성해보세요!</p>
                    </div>
                ` : posts.map(post => `
                    <div class="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer" 
                         onclick="viewPost('${post.id}')">
                        <div class="flex justify-between items-start mb-3">
                            <div class="flex-1">
                                <h3 class="font-semibold text-lg text-gray-900 mb-2">${post.title}</h3>
                                <p class="text-gray-600 line-clamp-2">${post.content.substring(0, 150)}${post.content.length > 150 ? '...' : ''}</p>
                            </div>
                            <div class="flex items-center gap-2 text-sm text-gray-500">
                                <span><i class="fas fa-eye mr-1"></i>${post.views || 0}</span>
                                <span><i class="fas fa-comment mr-1"></i>${post.comments ? post.comments.length : 0}</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center text-sm text-gray-500">
                            <div class="flex items-center gap-4">
                                <span><i class="fas fa-user mr-1"></i>${post.author}</span>
                                <span><i class="fas fa-calendar mr-1"></i>${formatBoardDate(post.createdAt)}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                ${post.category ? `<span class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">${post.category}</span>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = boardHtml;
}

// 글쓰기 폼 표시
function showWriteForm() {
    currentBoardView = 'write';
    currentPostId = null;
    
    const writeHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-edit mr-3" style="color: var(--toss-primary);"></i>
                            게시글 작성
                        </h2>
                        <p class="toss-card-subtitle">새로운 게시글을 작성하세요</p>
                    </div>
                    <button onclick="loadBoardList()" class="toss-button-secondary">
                        <i class="fas fa-arrow-left mr-2"></i>목록으로
                    </button>
                </div>
            </div>
            
            <form onsubmit="event.preventDefault(); savePost();" class="space-y-6">
                <div>
                    <label for="postTitle" class="toss-label">제목</label>
                    <input type="text" id="postTitle" class="toss-input" placeholder="제목을 입력하세요" required>
                </div>
                
                <div>
                    <label for="postCategory" class="toss-label">카테고리 (선택사항)</label>
                    <select id="postCategory" class="toss-input">
                        <option value="">카테고리 선택</option>
                        <option value="공지사항">공지사항</option>
                        <option value="업무공유">업무공유</option>
                        <option value="일반소통">일반소통</option>
                        <option value="질문">질문</option>
                        <option value="기타">기타</option>
                    </select>
                </div>
                
                <div>
                    <label for="postContent" class="toss-label">내용</label>
                    <textarea id="postContent" class="toss-input" rows="12" placeholder="내용을 입력하세요" required></textarea>
                </div>
                
                <div class="flex justify-end gap-3 pt-4 border-t" style="border-color: var(--toss-gray-200);">
                    <button type="button" onclick="loadBoardList()" class="toss-button-secondary">취소</button>
                    <button type="submit" class="toss-button-primary">
                        <i class="fas fa-save mr-2"></i>저장하기
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = writeHtml;
}

// 게시글 저장
function savePost() {
    const title = document.getElementById('postTitle').value.trim();
    const category = document.getElementById('postCategory').value;
    const content = document.getElementById('postContent').value.trim();
    
    // 제목이 없으면 자동으로 제목 생성
    let finalTitle = title;
    if (!title) {
        const now = new Date();
        finalTitle = `게시글 ${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
    
    // 내용이 없으면 기본 내용 생성
    let finalContent = content;
    if (!content) {
        finalContent = '내용을 입력해주세요.';
    }
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const settings = JSON.parse(localStorage.getItem('schoolDocSettings') || '{}');
    const author = settings.defaultTeacher || '익명';
    
    const newPost = {
        id: currentPostId || Date.now().toString(),
        title: title,
        category: category,
        content: content,
        author: author,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        views: currentPostId ? (posts.find(p => p.id === currentPostId)?.views || 0) : 0,
        comments: currentPostId ? (posts.find(p => p.id === currentPostId)?.comments || []) : []
    };
    
    if (currentPostId) {
        // 수정
        const index = posts.findIndex(p => p.id === currentPostId);
        if (index !== -1) {
            posts[index] = newPost;
        }
    } else {
        // 새 글
        posts.unshift(newPost);
    }
    
    localStorage.setItem('boardPosts', JSON.stringify(posts));
    showNotification(currentPostId ? '게시글이 수정되었습니다.' : '게시글이 작성되었습니다.', 'success');
    
    // 게시글 상세보기로 이동
    viewPost(newPost.id);
}

// 게시글 상세보기
function viewPost(postId) {
    currentBoardView = 'view';
    currentPostId = postId;
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        showNotification('게시글을 찾을 수 없습니다.', 'error');
        loadBoardList();
        return;
    }
    
    // 조회수 증가
    post.views = (post.views || 0) + 1;
    localStorage.setItem('boardPosts', JSON.stringify(posts));
    
    const viewHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-file-alt mr-3" style="color: var(--toss-primary);"></i>
                            ${post.title}
                        </h2>
                        <div class="flex items-center gap-4 text-sm text-gray-600 mt-2">
                            <span><i class="fas fa-user mr-1"></i>${post.author}</span>
                            <span><i class="fas fa-calendar mr-1"></i>${formatBoardDate(post.createdAt)}</span>
                            <span><i class="fas fa-eye mr-1"></i>조회 ${post.views}</span>
                            ${post.category ? `<span class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">${post.category}</span>` : ''}
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="editPost('${postId}')" class="toss-button-secondary">
                            <i class="fas fa-edit mr-2"></i>수정
                        </button>
                        <button onclick="deletePost('${postId}')" class="toss-button-secondary text-red-600 hover:bg-red-50">
                            <i class="fas fa-trash mr-2"></i>삭제
                        </button>
                        <button onclick="loadBoardList()" class="toss-button-secondary">
                            <i class="fas fa-arrow-left mr-2"></i>목록
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- 게시글 내용 -->
            <div class="prose max-w-none mb-8">
                <div class="whitespace-pre-wrap text-gray-800 leading-relaxed">${post.content}</div>
            </div>
            
            <!-- 댓글 섹션 -->
            <div class="border-t pt-6" style="border-color: var(--toss-gray-200);">
                <h3 class="font-semibold text-lg mb-4">
                    <i class="fas fa-comments mr-2" style="color: var(--toss-primary);"></i>
                    댓글 (${post.comments ? post.comments.length : 0})
                </h3>
                
                <!-- 댓글 작성 -->
                <div class="mb-6">
                    <textarea id="commentContent" class="toss-input" rows="3" placeholder="댓글을 입력하세요..."></textarea>
                    <div class="flex justify-end mt-2">
                        <button onclick="addComment('${postId}')" class="toss-button-primary">
                            <i class="fas fa-paper-plane mr-2"></i>댓글 작성
                        </button>
                    </div>
                </div>
                
                <!-- 댓글 목록 -->
                <div class="space-y-4">
                    ${post.comments && post.comments.length > 0 ? post.comments.map(comment => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-start mb-2">
                                <div class="flex items-center gap-2">
                                    <span class="font-medium text-gray-900">${comment.author}</span>
                                    <span class="text-sm text-gray-500">${formatBoardDate(comment.createdAt)}</span>
                                </div>
                                <button onclick="deleteComment('${postId}', '${comment.id}')" class="text-red-600 hover:text-red-800 text-sm">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                            <div class="text-gray-700">${comment.content}</div>
                        </div>
                    `).join('') : `
                        <div class="text-center py-8 text-gray-500">
                            <i class="fas fa-comment-slash text-2xl mb-2"></i>
                            <p>아직 댓글이 없습니다.</p>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = viewHtml;
}

// 게시글 수정
function editPost(postId) {
    currentBoardView = 'edit';
    currentPostId = postId;
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        showNotification('게시글을 찾을 수 없습니다.', 'error');
        loadBoardList();
        return;
    }
    
    const editHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-edit mr-3" style="color: var(--toss-primary);"></i>
                            게시글 수정
                        </h2>
                        <p class="toss-card-subtitle">게시글을 수정하세요</p>
                    </div>
                    <button onclick="viewPost('${postId}')" class="toss-button-secondary">
                        <i class="fas fa-arrow-left mr-2"></i>돌아가기
                    </button>
                </div>
            </div>
            
            <form onsubmit="event.preventDefault(); savePost();" class="space-y-6">
                <div>
                    <label for="postTitle" class="toss-label">제목</label>
                    <input type="text" id="postTitle" class="toss-input" value="${post.title}" required>
                </div>
                
                <div>
                    <label for="postCategory" class="toss-label">카테고리 (선택사항)</label>
                    <select id="postCategory" class="toss-input">
                        <option value="">카테고리 선택</option>
                        <option value="공지사항" ${post.category === '공지사항' ? 'selected' : ''}>공지사항</option>
                        <option value="업무공유" ${post.category === '업무공유' ? 'selected' : ''}>업무공유</option>
                        <option value="일반소통" ${post.category === '일반소통' ? 'selected' : ''}>일반소통</option>
                        <option value="질문" ${post.category === '질문' ? 'selected' : ''}>질문</option>
                        <option value="기타" ${post.category === '기타' ? 'selected' : ''}>기타</option>
                    </select>
                </div>
                
                <div>
                    <label for="postContent" class="toss-label">내용</label>
                    <textarea id="postContent" class="toss-input" rows="12" required>${post.content}</textarea>
                </div>
                
                <div class="flex justify-end gap-3 pt-4 border-t" style="border-color: var(--toss-gray-200);">
                    <button type="button" onclick="viewPost('${postId}')" class="toss-button-secondary">취소</button>
                    <button type="submit" class="toss-button-primary">
                        <i class="fas fa-save mr-2"></i>수정하기
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = editHtml;
}

// 게시글 삭제
function deletePost(postId) {
    if (!confirm('정말로 이 게시글을 삭제하시겠습니까?')) return;
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const filteredPosts = posts.filter(p => p.id !== postId);
    localStorage.setItem('boardPosts', JSON.stringify(filteredPosts));
    
    showNotification('게시글이 삭제되었습니다.', 'success');
    loadBoardList();
}

// 댓글 추가
function addComment(postId) {
    const content = document.getElementById('commentContent').value.trim();
    
    if (!content) {
        showNotification('댓글 내용을 입력해주세요.', 'error');
        return;
    }
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
        showNotification('게시글을 찾을 수 없습니다.', 'error');
        return;
    }
    
    const settings = JSON.parse(localStorage.getItem('schoolDocSettings') || '{}');
    const author = settings.defaultTeacher || '익명';
    
    const comment = {
        id: Date.now().toString(),
        content: content,
        author: author,
        createdAt: new Date().toISOString()
    };
    
    if (!posts[postIndex].comments) {
        posts[postIndex].comments = [];
    }
    
    posts[postIndex].comments.push(comment);
    localStorage.setItem('boardPosts', JSON.stringify(posts));
    
    document.getElementById('commentContent').value = '';
    showNotification('댓글이 작성되었습니다.', 'success');
    
    // 댓글 목록 새로고침
    viewPost(postId);
}

// 댓글 삭제
function deleteComment(postId, commentId) {
    if (!confirm('정말로 이 댓글을 삭제하시겠습니까?')) return;
    
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
        showNotification('게시글을 찾을 수 없습니다.', 'error');
        return;
    }
    
    posts[postIndex].comments = posts[postIndex].comments.filter(c => c.id !== commentId);
    localStorage.setItem('boardPosts', JSON.stringify(posts));
    
    showNotification('댓글이 삭제되었습니다.', 'success');
    viewPost(postId);
}

// 게시글 검색
function searchBoardPosts() {
    const searchTerm = document.getElementById('boardSearch').value.toLowerCase();
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    
    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) || 
        post.content.toLowerCase().includes(searchTerm) ||
        post.author.toLowerCase().includes(searchTerm)
    );
    
    // 검색 결과 표시
    const searchHtml = `
        <div class="toss-card">
            <div class="toss-card-header">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="toss-card-title">
                            <i class="fas fa-search mr-3" style="color: var(--toss-primary);"></i>
                            검색 결과
                        </h2>
                        <p class="toss-card-subtitle">"${searchTerm}" 검색 결과 (${filteredPosts.length}건)</p>
                    </div>
                    <button onclick="loadBoardList()" class="toss-button-secondary">
                        <i class="fas fa-arrow-left mr-2"></i>목록으로
                    </button>
                </div>
            </div>
            
            <div class="space-y-4">
                ${filteredPosts.length === 0 ? `
                    <div class="text-center py-12 text-gray-500">
                        <i class="fas fa-search text-4xl mb-4"></i>
                        <p>검색 결과가 없습니다.</p>
                    </div>
                ` : filteredPosts.map(post => `
                    <div class="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer" 
                         onclick="viewPost('${post.id}')">
                        <div class="flex justify-between items-start mb-3">
                            <div class="flex-1">
                                <h3 class="font-semibold text-lg text-gray-900 mb-2">${post.title}</h3>
                                <p class="text-gray-600 line-clamp-2">${post.content.substring(0, 150)}${post.content.length > 150 ? '...' : ''}</p>
                            </div>
                            <div class="flex items-center gap-2 text-sm text-gray-500">
                                <span><i class="fas fa-eye mr-1"></i>${post.views || 0}</span>
                                <span><i class="fas fa-comment mr-1"></i>${post.comments ? post.comments.length : 0}</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center text-sm text-gray-500">
                            <div class="flex items-center gap-4">
                                <span><i class="fas fa-user mr-1"></i>${post.author}</span>
                                <span><i class="fas fa-calendar mr-1"></i>${formatBoardDate(post.createdAt)}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                ${post.category ? `<span class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">${post.category}</span>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('documentForm').innerHTML = searchHtml;
}

// 게시판 날짜 포맷팅
function formatBoardDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        return '오늘';
    } else if (diffDays === 2) {
        return '어제';
    } else if (diffDays <= 7) {
        return `${diffDays - 1}일 전`;
    } else {
        return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
    }
}

// 초기 공지사항 등록
function initializeBoardPosts() {
    const posts = JSON.parse(localStorage.getItem('boardPosts') || '[]');
    
    // 이미 초기화되었는지 확인
    if (posts.length > 0) {
        return; // 이미 게시글이 있으면 초기화하지 않음
    }
    
    const initialPosts = [
        {
            id: 'notice-absence-sheet',
            title: '📋 결석계 시트 링크',
            category: '공지사항',
            content: `결석계 시트 링크입니다.

🔗 링크: https://docs.google.com/spreadsheets/d/1XkYHUahv3tBvUBNT_SYpkCWH2jouhxVI17YUI7y2ntM/edit?usp=sharing

이 링크를 통해 결석계를 관리할 수 있습니다.`,
            author: '시스템 관리자',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            views: 0,
            comments: []
        },
        {
            id: 'notice-afterschool-sheet',
            title: '📚 방과후학교 시트 링크',
            category: '공지사항',
            content: `방과후학교 시트 링크입니다.

🔗 링크: https://docs.google.com/spreadsheets/d/13FoYcDqlzH28nuhFYPekXEpbEDpwdixPmC8WvBd03Tg/edit?gid=826408672#gid=826408672

이 링크를 통해 방과후학교 관련 업무를 관리할 수 있습니다.`,
            author: '시스템 관리자',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            views: 0,
            comments: []
        }
    ];
    
    localStorage.setItem('boardPosts', JSON.stringify(initialPosts));
    console.log('게시판 초기 공지사항이 등록되었습니다.');
}

// 앱 시작 시 초기화 실행
document.addEventListener('DOMContentLoaded', function() {
    initializeBoardPosts();
});

// 전역 함수로 내보내기
window.selectBoardDocument = selectBoardDocument;
window.loadBoardList = loadBoardList;
window.showWriteForm = showWriteForm;
window.savePost = savePost;
window.viewPost = viewPost;
window.editPost = editPost;
window.deletePost = deletePost;
window.addComment = addComment;
window.deleteComment = deleteComment;
window.searchBoardPosts = searchBoardPosts;
window.initializeBoardPosts = initializeBoardPosts;
