const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

// 나중에 다른 엔진으로 교체하기 쉽게 설정
const SEARCH_ENGINES = {
    google: "https://www.google.com/search?q=",
    naver: "https://search.naver.com/search.naver?query=",
    bing: "https://www.bing.com/search?q="
};

let currentEngine = "google"; // 기본 엔진

function handleSearchSubmit(event) {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query !== "") {
        const searchUrl = SEARCH_ENGINES[currentEngine] + encodeURIComponent(query);
        window.open(searchUrl, "_blank"); // 새 탭에서 검색 결과 열기
        searchInput.value = "";
    }
}

searchForm.addEventListener("submit", handleSearchSubmit);
