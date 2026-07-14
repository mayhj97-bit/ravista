/**
 * Configuration & Deep Links
 * 이 영역의 URL만 수정하면 사이트 전체의 링크가 일괄 변경됩니다.
 */
const CONFIG = {
    // 카카오톡 오픈채팅 URL
    KAKAO_CHAT_URL: "https://open.kakao.com/o/sSzaMYDi", 
    // 매장 전화번호
    PHONE_NUMBER: "010-1234-5678",
    // 추후 스마트스토어 개설 시 연결할 URL
    STORE_URL: "" 
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. 카카오톡 버튼 링크 일괄 적용
    const kakaoBtns = document.querySelectorAll(".cta-kakao");
    kakaoBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            
            // 만약 STORE_URL이 세팅되어 있다면 스마트스토어로 이동
            if (CONFIG.STORE_URL) {
                window.location.href = CONFIG.STORE_URL;
            } else {
                // 기본값: 카카오톡 오픈채팅
                window.location.href = CONFIG.KAKAO_CHAT_URL;
            }
        });
    });

    // 2. 전화번호 일괄 적용 (안전성을 위해 tel: 링크 속성 업데이트)
    const phoneBtn = document.getElementById("btn-phone");
    if(phoneBtn) {
        phoneBtn.setAttribute("href", `tel:${CONFIG.PHONE_NUMBER.replace(/-/g, '')}`);
    }

    // 3. 모바일 FAQ 아코디언 상호작용 (한 번에 하나씩만 열리도록)
    const detailsElements = document.querySelectorAll('.faq-accordion details');
    detailsElements.forEach(targetDetail => {
        targetDetail.addEventListener('click', () => {
            detailsElements.forEach(detail => {
                if (detail !== targetDetail) {
                    detail.removeAttribute('open');
                }
            });
        });
    });
});
