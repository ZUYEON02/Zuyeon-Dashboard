const API_KEY = "UUEU9nUV16EDFi72PyyERYEEp7NUnMql7vt2R9Vw+8qHuq4M/myumqix/rvisqTqwTwdHF0t806qPuRmUhNiOQ==";

// 위경도를 기상청 격자 좌표(nx, ny)로 변환하는 함수
function dfs_xy_conv(v1, v2) {
    const RE = 6371.00877; // 지구 반지름(km)
    const GRID = 5.0; // 격자 간격(km)
    const SLAT1 = 30.0; // 투영 위도1(degree)
    const SLAT2 = 60.0; // 투영 위도2(degree)
    const OLON = 126.0; // 기준점 경도(degree)
    const OLAT = 38.0; // 기준점 위도(degree)
    const XO = 43; // 기준점 X좌표(GRID)
    const YO = 136; // 기준점 Y좌표(GRID)

    const DEGRAD = Math.PI / 180.0;
    const re = RE / GRID;
    const slat1 = SLAT1 * DEGRAD;
    const slat2 = SLAT2 * DEGRAD;
    const olon = OLON * DEGRAD;
    const olat = OLAT * DEGRAD;

    let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
    sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
    let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
    sf = Math.pow(sf, sn) * Math.cos(slat1) / sn;
    let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
    ro = re * sf / Math.pow(ro, sn);
    let rs = {};

    let ra = Math.tan(Math.PI * 0.25 + (v1) * DEGRAD * 0.5);
    ra = re * sf / Math.pow(ra, sn);
    let theta = v2 * DEGRAD - olon;
    if (theta > Math.PI) theta -= 2.0 * Math.PI;
    if (theta < -Math.PI) theta += 2.0 * Math.PI;
    theta *= sn;
    rs['x'] = Math.floor(ra * Math.sin(theta) + XO + 0.5);
    rs['y'] = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);
    return rs;
}

function onGeoOk(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const grid = dfs_xy_conv(lat, lon);
    
    // 기상청 API 날짜/시간 형식 맞추기 (오늘 날짜, 가장 최근 정시)
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const baseDate = `${year}${month}${day}`;
    
    // 초단기실황은 매시 40분에 생성되므로, 안전하게 1시간 전 데이터 호출 로직
    let hours = now.getHours();
    let mins = now.getMinutes();
    if (mins < 45) { // 45분 이전이면 전 시간 데이터 호출
        hours -= 1;
        if (hours < 0) {
            // 자정 이전이면 날짜도 바꿔야 하지만 간단하게 00시로 세팅
            hours = 0;
        }
    }
    const baseTime = String(hours).padStart(2, "0") + "00";

    // 인증키 이중 인코딩 방지를 위해 안전하게 처리
    const serviceKey = "UUEU9nUV16EDFi72PyyERYEEp7NUnMql7vt2R9Vw+8qHuq4M/myumqix/rvisqTqwTwdHF0t806qPuRmUhNiOQ==";

    const url = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=${encodeURIComponent(serviceKey)}&pageNo=1&numOfRows=10&dataType=JSON&base_date=${baseDate}&base_time=${baseTime}&nx=${grid.x}&ny=${grid.y}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const items = data.response.body.items.item;
            // T1H는 기온, PTY는 강수형태
            const tempItem = items.find(item => item.category === "T1H");
            const ptyItem = items.find(item => item.category === "PTY");
            
            let ptyText = "맑음";
            if (ptyItem.obsrValue === "1") ptyText = "비";
            else if (ptyItem.obsrValue === "2") ptyText = "비/눈";
            else if (ptyItem.obsrValue === "3") ptyText = "눈";
            else if (ptyItem.obsrValue === "4") ptyText = "소나기";

            const weather = document.querySelector("#weather span:first-child");
            const city = document.querySelector("#weather span:last-child");
            
            weather.innerText = `${ptyText} / ${tempItem.obsrValue}°C`;
            city.innerText = "기상청 실시간";
        })
        .catch(error => {
            console.log("날씨 정보를 가져올 수 없습니다.", error);
            const weather = document.querySelector("#weather span:first-child");
            weather.innerText = "날씨 정보 대기 중...";
        });
}

function onGeoError() {
    alert("위치 정보를 찾을 수 없어 날씨를 제공할 수 없습니다.");
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);
