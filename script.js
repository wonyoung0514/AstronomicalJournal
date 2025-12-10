// 상단 네비바
const nav = document.querySelector('.navbar');
const menuItems = document.querySelectorAll('#nav-menu li a');

menuItems.forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault();

        // 모든 메뉴 비활성화
        menuItems.forEach(i => i.classList.remove('active'));

        // 현재 클릭된 메뉴 활성화
        item
            .classList
            .add('active');

        // 부드러운 스크롤 이동
        const targetId = item.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 프로필 노트 애니메이션
document.addEventListener("DOMContentLoaded", () => {
    const profileFile = document.querySelector(".profile-file");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // 화면 안으로 들어오면 애니메이션 실행
                profileFile
                    .classList
                    .add("animate");
            } else {
                // 화면 밖으로 나가면 클래스 제거 다시 들어올 때 재실행
                profileFile
                    .classList
                    .remove("animate");
            }
        });
    }, {
        threshold: 0.4, // 요소가 40% 이상 보일 때 트리거
    });

    observer.observe(profileFile);
});

// 별들 반짝이는거 랜덤 시간
document.addEventListener("DOMContentLoaded", () => {
    const stars = document.querySelectorAll(".constellation-star");

    stars.forEach(star => {
        // 0 ~ 5초 사이의 랜덤한 시작 지연
        const randomDelay = (Math.random() * 5).toFixed(2);
        // 2 ~ 5초 사이의 랜덤한 지속 시간
        const randomDuration = (2 + Math.random() * 3).toFixed(2);

        star.style.animationDelay = `${randomDelay}s`;
        star.style.animationDuration = `${randomDuration}s`;
    });
});








document.addEventListener('DOMContentLoaded', () => {
  const stars = document.querySelectorAll('.constellation-star.constellation-star--large');
  const tooltip = document.querySelector('.custom-tooltip');
  const tooltipLogo = tooltip.querySelector('.tooltip-logo');
  const tooltipTitle = tooltip.querySelector('.tooltip-title');
  const tooltipDesc = tooltip.querySelector('.tooltip-desc');

  stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
      tooltipLogo.src = star.dataset.icon;
      tooltipTitle.textContent = star.dataset.skill;
      tooltipDesc.innerHTML = star.dataset.desc.replace(/\n/g, '<br>');
      tooltip.classList.add('active');
    });

    star.addEventListener('mousemove', e => {
      tooltip.style.left = e.pageX + 20 + 'px';
      tooltip.style.top = e.pageY + 20 + 'px';
    });

    star.addEventListener('mouseleave', () => {
      tooltip.classList.remove('active');
    });
  });
});
























document.addEventListener('DOMContentLoaded', () => {
  const waveColors = ['#00b4ff', '#9b5de5', '#36598A'];

  // 모든 카드 처리
  document.querySelectorAll('.radio-card').forEach((card, index) => {
    const wave = card.querySelector('.radio-wave');
    const svgNS = 'http://www.w3.org/2000/svg';

    /* ----------------------------------------------------------
       🎵 1. 카드 회전 (3D Flip)
    ---------------------------------------------------------- */
    card.addEventListener('click', (e) => {
      if (e.target.closest('.radio-controls')) return; // ▶ II 클릭 시 제외
      card.classList.toggle('flipped');
    });

    /* ----------------------------------------------------------
       🌊 2. 파형 SVG 생성
    ---------------------------------------------------------- */
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 800 200');
    svg.setAttribute('preserveAspectRatio', 'none');
    wave.appendChild(svg);

    const barCount = 80;
    const bars = [];
    const color = waveColors[index % waveColors.length];

    for (let i = 0; i < barCount; i++) {
      const bar = document.createElementNS(svgNS, 'rect');
      const x = (i * 800) / barCount;
      const width = 800 / barCount - 2;
      bar.setAttribute('x', x);
      bar.setAttribute('width', width);
      bar.setAttribute('fill', color);
      bar.setAttribute('opacity', 0.9);
      svg.appendChild(bar);

      bars.push({
        element: bar,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.015
      });
    }

    /* ----------------------------------------------------------
       ⚙️ 3. 파형 애니메이션 제어
    ---------------------------------------------------------- */
    let isPlaying = false;
    let animationId = null;
    let baseTime = 0;
    let startTime = 0;

    function drawWave(offset = 0) {
      bars.forEach((bar, i) => {
        const waveVal = Math.sin(offset + i * 0.5 + bar.phase) * 0.5 + 0.5;
        const height = 10 + waveVal * 50;
        const y = 100 - height / 2;
        bar.element.setAttribute('y', y);
        bar.element.setAttribute('height', height);
        bar.element.setAttribute('rx', 1.5);
      });
    }

    function animate() {
      const now = Date.now();
      const elapsed = baseTime + (now - startTime);
      const time = elapsed * 0.002;
      drawWave(time * 2);
      if (isPlaying) animationId = requestAnimationFrame(animate);
    }

    /* ----------------------------------------------------------
       ▶ / II 버튼 클릭 시 파형 제어
    ---------------------------------------------------------- */
    const playBtn = card.querySelector('.radio-controls span:first-child');
    const pauseBtn = card.querySelector('.radio-controls span:last-child');

    playBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // 카드 회전 방지
      if (!isPlaying) {
        isPlaying = true;
        startTime = Date.now();
        animate();
      }
    });

    pauseBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // 카드 회전 방지
      if (isPlaying) {
        isPlaying = false;
        baseTime += Date.now() - startTime;
        cancelAnimationFrame(animationId);
      }
    });

    /* ----------------------------------------------------------
       🌙 4. 초기 정적 파형 렌더링
    ---------------------------------------------------------- */
    drawWave();
  });
});




document.addEventListener('DOMContentLoaded', () => {
  const fadeOverlay = document.getElementById('fade-overlay');

  //  모든 hero overlay 이미지 선택
  const heroOverlays = document.querySelectorAll(
    '.Telescope-hero-overlay, .Book-hero-overlay, .Spacesuit-hero-overlay, .Star-hero-overlay, .Prism-hero-overlay'
  );

  heroOverlays.forEach(el => {
    el.addEventListener('click', () => {
      const targetId = el.dataset.target; // HTML의 data-target 값 읽기

      // 페이드 아웃 시작
      fadeOverlay.classList.add('active');

      // 일정 시간 후 스크롤 이동
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

        // 페이드 인
        setTimeout(() => {
          fadeOverlay.classList.remove('active');
        }, 800);
      }, 300);
    });
  });
});








const skyPanel = document.querySelector('.sky-panel');
const constellationPanel = document.querySelector('.constellation-panel');

function createStars(containerSelector, count) {
    const container = document.querySelector(containerSelector);
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(star);
    }
}

createStars('.sky-panel', 150);
createStars('.constellation-panel', 100);

const bgColor = '#1d2e52 ';
const threshold = 0.6;
let painting = false;
const placedClouds = [];

const clouds = [...document.querySelectorAll('.cloud')].map(cloud => {
    const img = cloud.querySelector('img');
    const canvas = cloud.querySelector('canvas');
    const ctx = canvas.getContext('2d');

    function setRandomPositionAndSize() {
        const parent = cloud.parentElement;
        const parentRect = parent.getBoundingClientRect();

        const scale = 0.8 + Math.random() * 0.4;
        const imgWidth = img.naturalWidth * scale;
        const imgHeight = img.naturalHeight * scale;

        let x,
            y;
        const maxAttempts = 50;
        let attempt = 0;
        let tooClose = false;

        do {
            x = Math.random() * (parentRect.width - imgWidth);
            y = Math.random() * (parentRect.height - imgHeight);
            tooClose = false;

            placedClouds.forEach(pos => {
                const dx = (x + imgWidth / 2) - (pos.x + pos.w / 2);
                const dy = (y + imgHeight / 2) - (pos.y + pos.h / 2);
                const distance = Math.sqrt(dx * dx + dy * dy);
                const minDistance = Math.min(imgWidth, imgHeight) * 0.6;
                if (distance < minDistance) 
                    tooClose = true;
                }
            );

            attempt++;
        } while (tooClose && attempt < maxAttempts);

        placedClouds.push({x, y, w: imgWidth, h: imgHeight});

        cloud.style.left = `${x}px`;
        cloud.style.top = `${y}px`;
        cloud.style.width = `${imgWidth}px`;
        cloud.style.height = `${imgHeight}px`;
        cloud.style.transform = `scale(1)`; // 스케일 대신 직접 크기 적용

        canvas.width = imgWidth;
        canvas.height = imgHeight;
        canvas.style.width = `${imgWidth}px`;
        canvas.style.height = `${imgHeight}px`;

        ctx.lineWidth = 50;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = bgColor;
    }

    // 이미지가 로드된 후에만 위치 지정
    img.onload = () => {
        setRandomPositionAndSize();
        img.style.display = 'block'; // 보이도록 강제 설정
    };
    if (img.complete) 
        img.onload();
    
    return {cloud, img, canvas, ctx, faded: false};
});

// 드로잉 이벤트
window.addEventListener('mousedown', e => {
    painting = true;
    drawAll(e);
});

window.addEventListener('mouseup', () => {
    painting = false;
    clouds.forEach(c => c.ctx.beginPath());
    checkAllCoverage();
});

window.addEventListener('mousemove', e => {
    if (!painting) 
        return;
    drawAll(e);
});

function drawAll(e) {
    clouds.forEach(({canvas, ctx}) => {
        const rect = canvas.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
        }
    });
}

function checkAllCoverage() {
    clouds.forEach(({cloud, ctx, canvas, faded}) => {
        if (faded) 
            return;
        const data = ctx
            .getImageData(0, 0, canvas.width, canvas.height)
            .data;
        let count = 0;
        for (let i = 3; i < data.length; i += 4) 
            if (data[i] > 0) 
                count++;
    const coverage = count / (canvas.width * canvas.height);
        if (coverage > threshold) {
            cloud.style.transition = 'opacity 1s ease';
            cloud.style.opacity = 0;
            setTimeout(() => (cloud.style.display = 'none'), 1000);
            cloud.faded = true;
        }
    });
}

const btn = document.querySelector('.btn_submit');
const c1 = document.querySelector('.colour-1');
const c2 = document.querySelector('.colour-2');
const c3 = document.querySelector('.colour-3');
const palette = document.getElementById('palette');

// 팔레트별 고정 Aurora 색상 세트
const presetPalettes = {
    "#505CE6": [
        "#505CE6", "#AB91FC", "#5826D2"
    ],
    "#271198": [
        "#271198", "#D765F0", "#A965F0"
    ],
    "#224E75": [
        "#224E75", "#6255D9", "#5571D9"
    ],
    "#4F239E": [
        "#4F239E", "#E36FE2", "#BE6FE3"
    ],
    "#F5F5F5": ["#F5F5F5", "#F5F5F5", "#F5F5F5"]
};

// 팔레트 클릭 시: 해당 프리셋 Aurora 색상 세트 로드
palette.addEventListener('click', e => {
    if (e.target.classList.contains('swatch')) {
        const pickedColor = rgbToHex(e.target.style.background);

        // 프리셋 존재 여부 확인
        const preset = presetPalettes[pickedColor.toUpperCase()];
        if (preset) {
            document
                .getElementById('color1')
                .value = preset[0];
            document
                .getElementById('color2')
                .value = preset[1];
            document
                .getElementById('color3')
                .value = preset[2];
        } else {
            console.warn(`${pickedColor} 프리셋이 없습니다!`);
        }
    }
});

// RGB → HEX 변환 함수
function rgbToHex(rgb) {
    const result = rgb.match(/\d+/g);
    return (
        '#' + result.map(x => parseInt(x).toString(16).padStart(2, '0')).join('')
    );
}

// Aurora 색상 업데이트
btn.addEventListener('click', () => {
    const color1 = document
        .getElementById('color1')
        .value;
    const color2 = document
        .getElementById('color2')
        .value;
    const color3 = document
        .getElementById('color3')
        .value;

    // 기존 오로라 fade-out
    [c1, c2, c3].forEach(el => {
        el.style.transition = 'opacity 0.5s ease';
        el.style.opacity = 0;
    });

    // 새 Aurora fade-in
    setTimeout(() => {
        c1.style.boxShadow = `0 0 60vmax 60vmax ${color1}`;
        c2.style.boxShadow = `0 0 60vmax 60vmax ${color2}`;
        c3.style.boxShadow = `0 0 60vmax 60vmax ${color3}`;
        [c1, c2, c3].forEach(el => {
            el.style.transition = 'box-shadow 1s ease, opacity 1s ease';
            el.style.opacity = 0.8;
        });
    }, 400);
});
