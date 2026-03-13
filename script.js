document.addEventListener('DOMContentLoaded', () => {
    // 1. 시계 및 날짜 업데이트
    const timeDisplay = document.getElementById('current-time');
    const dateDisplay = document.getElementById('current-date');
    const greetingText = document.getElementById('greeting-text');

    function updateTime() {
        const now = new Date();
        
        // 시간 포맷팅 (HH:MM:SS)
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;

        // 날짜 포맷팅 (YYYY년 MM월 DD일 요일)
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        dateDisplay.textContent = now.toLocaleDateString('ko-KR', options);

        // 시간에 따른 인사말 변경
        const hour = now.getHours();
        if (hour >= 5 && hour < 12) {
            greetingText.textContent = '좋은 아침입니다! ☀️';
        } else if (hour >= 12 && hour < 18) {
            greetingText.textContent = '활기찬 오후 되세요! ☕';
        } else if (hour >= 18 && hour < 22) {
            greetingText.textContent = '수고 많으셨습니다. 편안한 저녁 되세요! 🌙';
        } else {
            greetingText.textContent = '평온한 밤 되세요! 🌌';
        }
    }

    setInterval(updateTime, 1000);
    updateTime();

    // 2. 나의 할일 (Todo List) 로직
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const todoCount = document.getElementById('todo-count');

    // 샘플 데이터 배열
    let todos = [
        { id: 1, text: '아침 조깅 30분', completed: true, priority: 'medium' },
        { id: 2, text: '클라이언트 A 제안서 초안 작성', completed: false, priority: 'high' },
        { id: 3, text: '팀 회의 준비 자료 검토', completed: false, priority: 'medium' },
        { id: 4, text: '기술 서적 1장 읽기', completed: false, priority: 'low' }
    ];

    // 할일 렌더링 함수
    function renderTodos() {
        todoList.innerHTML = '';
        
        // 정렬: 미완료를 위로, 완료를 아래로
        const sortedTodos = [...todos].sort((a, b) => a.completed === b.completed ? 0 : a.completed ? 1 : -1);

        sortedTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div class="todo-content" onclick="toggleTodo(${todo.id})">
                    <div class="checkbox">
                        <i class="ph-bold ph-check"></i>
                    </div>
                    <span class="todo-text">${todo.text}</span>
                </div>
                <button class="btn-delete" onclick="deleteTodo(${todo.id})">
                    <i class="ph ph-trash"></i>
                </button>
            `;
            todoList.appendChild(li);
        });

        // 카운터 업데이트
        const completedCount = todos.filter(t => t.completed).length;
        todoCount.textContent = `${completedCount}/${todos.length}`;
    }

    // 새 할일 추가 기능
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text: text,
                completed: false,
                priority: 'medium' // 기본 중요도
            };
            todos.unshift(newTodo); // 배열 맨 앞에 추가
            todoInput.value = '';
            renderTodos();
        }
    });

    // 글로벌 스코프에 함수 노출 (인라인 이벤트 핸들러용)
    window.toggleTodo = function(id) {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        renderTodos();
    };

    window.deleteTodo = function(id) {
        todos = todos.filter(todo => todo.id !== id);
        renderTodos();
    };

    // 초기 렌더링
    renderTodos();
});
