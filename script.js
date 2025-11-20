// 습관 카드 클릭 이벤트
document.addEventListener('DOMContentLoaded', function() {
    const habitCards = document.querySelectorAll('.habit-card');
    
    habitCards.forEach(card => {
        card.addEventListener('click', function() {
            const habitTitle = this.querySelector('.habit-title').textContent;
            console.log('습관 선택:', habitTitle);
            // 여기에 습관 상세 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    });

    // 새 습관 추가 버튼
    const addHabitBtn = document.querySelector('.btn-add-habit');
    if (addHabitBtn) {
        addHabitBtn.addEventListener('click', function() {
            alert('새 습관 추가 기능이 곧 제공됩니다!');
            // 여기에 습관 추가 모달이나 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    }

    // 로그인 버튼
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            alert('로그인 페이지로 이동합니다.');
            // 여기에 로그인 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    }

    // 회원가입 버튼
    const signupBtn = document.querySelector('.btn-signup');
    if (signupBtn) {
        signupBtn.addEventListener('click', function() {
            alert('회원가입 페이지로 이동합니다.');
            // 여기에 회원가입 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    }

    // 네비게이션 메뉴 클릭 이벤트
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            // 활성 상태 업데이트
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            const menuText = this.textContent;
            console.log('메뉴 선택:', menuText);
            // 여기에 각 메뉴에 해당하는 페이지로 이동하는 로직을 추가할 수 있습니다
        });
    });

    // 로고 클릭 이벤트
    const logo = document.querySelector('.logo h1');
    if (logo) {
        logo.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            // 홈으로 이동하는 로직
        });
    }

    // 진행률 바 애니메이션
    const progressBars = document.querySelectorAll('.progress-fill');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => {
        observer.observe(bar);
    });
});
