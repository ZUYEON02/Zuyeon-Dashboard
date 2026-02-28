const sidebar = document.querySelector(".sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");

function toggleSidebar() {
    sidebar.classList.toggle("open");
    
    // 버튼 아이콘 변경 (선택 사항)
    if (sidebar.classList.contains("open")) {
        sidebarToggle.innerText = "✕"; // 닫기 아이콘
    } else {
        sidebarToggle.innerText = "☰"; // 메뉴 아이콘
    }
}

sidebarToggle.addEventListener("click", toggleSidebar);

// 사이드바 외부 클릭 시 닫기 기능 (편의성)
document.addEventListener("click", (event) => {
    if (!sidebar.contains(event.target) && !sidebarToggle.contains(event.target) && sidebar.classList.contains("open")) {
        toggleSidebar();
    }
});
