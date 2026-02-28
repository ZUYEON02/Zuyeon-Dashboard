const loginForm = document.querySelector("#login");
const loginInput = document.querySelector("#login_input");
const greeting = document.querySelector("#Greeting");

// 숨겨야 할 주요 요소들 리스트
const mainUIElements = [
    document.querySelector("#clock"),
    document.querySelector("#search-form"),
    document.querySelector("#todo-form"),
    document.querySelector("#pinned-container"),
    document.querySelector("#sidebar-toggle"),
    document.querySelector("#weather"),
    document.querySelector("#quick-links") // 퀵 링크 추가
];

const HIDDEN_CLASSNAME = "hidden";
const USER_NAME_KEY = "user_name";

function toggleMainUI(show) {
    mainUIElements.forEach(el => {
        if (el) {
            if (show) el.classList.remove(HIDDEN_CLASSNAME);
            else el.classList.add(HIDDEN_CLASSNAME);
        }
    });
}

function onLoginSubmit(event) {
    event.preventDefault();
    const userName = loginInput.value.trim();
    if (userName === "") return;
    
    if (loginForm) loginForm.classList.add(HIDDEN_CLASSNAME);
    localStorage.setItem(USER_NAME_KEY, userName);
    
    paintGreeting(userName);
    toggleMainUI(true); // 이름 입력 완료 시 UI 모두 표시
}

function paintGreeting(username) {
    if (greeting) {
        greeting.textContent = `안녕하세요, ${username}님`;
        greeting.classList.remove(HIDDEN_CLASSNAME);
    }
}

const savedUsername = localStorage.getItem(USER_NAME_KEY);

if (savedUsername === null) {
    // 처음 접속 시: 로그인 폼만 보여주고 나머지는 모두 숨김
    if (loginForm) {
        loginForm.classList.remove(HIDDEN_CLASSNAME);
        loginForm.addEventListener("submit", onLoginSubmit);
    }
    toggleMainUI(false);
} else {
    // 이미 이름이 있는 경우: 인사말과 UI 모두 표시
    paintGreeting(savedUsername);
    toggleMainUI(true);
}
