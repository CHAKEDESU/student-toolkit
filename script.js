
// Student Toolkit
// 8가지 도구 기능 구현

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 1. 글자 수 계산기
    // ========================================

    const charInput = document.getElementById("charInput");
    const charBtn = document.getElementById("charBtn");
    const excludeSpace = document.getElementById("excludeSpace");

    function countCharacters() {
        const text = charInput.value;

        // 공백 포함 글자 수
        const withSpace = Array.from(text).length;

        // 공백, 줄바꿈, 탭을 제외한 글자 수
        const withoutSpace = Array.from(
            text.replace(/\s/g, "")
        ).length;

        document.getElementById("charWithSpace").textContent =
            withSpace;

        document.getElementById("charWithoutSpace").textContent =
            withoutSpace;

        // 체크박스 선택 여부에 따라 결과 변경
        document.getElementById("charTotal").textContent =
            excludeSpace.checked ? withoutSpace : withSpace;
    }

    // 입력할 때마다 실시간 계산
    charInput.addEventListener("input", countCharacters);

    // 공백 제외 옵션 변경
    excludeSpace.addEventListener("change", countCharacters);

    // 계산 버튼 클릭
    charBtn.addEventListener("click", countCharacters);

    countCharacters();


    // ========================================
    // 2. D-day 계산기
    // ========================================

    const ddayInput = document.getElementById("ddayInput");
    const ddayBtn = document.getElementById("ddayBtn");
    const ddayResult = document.getElementById("ddayResult");

    function calculateDday() {

        if (!ddayInput.value) {
            ddayResult.textContent = "목표 날짜를 선택해 주세요.";
            return;
        }

        const today = new Date();

        const [year, month, day] =
            ddayInput.value.split("-").map(Number);

        // 시간 차이의 영향을 받지 않도록 날짜만 계산
        const todayDate = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const targetDate = Date.UTC(year, month - 1, day);

        const diff = Math.round(
            (targetDate - todayDate) / (1000 * 60 * 60 * 24)
        );

        if (diff > 0) {
            ddayResult.textContent = `D-${diff}`;
        } else if (diff === 0) {
            ddayResult.textContent = "D-Day";
        } else {
            ddayResult.textContent = `D+${Math.abs(diff)}`;
        }
    }

    ddayBtn.addEventListener("click", calculateDday);


    // ========================================
    // 공통 함수: 참여자 입력 처리
    // ========================================

    function getNames(text) {

        // 줄바꿈 또는 쉼표로 입력한 이름을 분리
        return text
            .split(/[\n,]+/)
            .map(name => name.trim())
            .filter(name => name !== "");
    }


    // ========================================
    // 공통 함수: 랜덤 배열 섞기
    // Fisher-Yates 알고리즘
    // ========================================

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }


    // ========================================
    // 3. 랜덤 순서 정하기
    // ========================================

    const randomInput = document.getElementById("randomInput");
    const randomBtn = document.getElementById("randomBtn");
    const randomResult = document.getElementById("randomResult");

    function generateRandomOrder() {

        const names = getNames(randomInput.value);

        if (names.length < 2) {
            randomResult.textContent =
                "참여자를 2명 이상 입력해 주세요.";
            return;
        }

        const shuffled = shuffleArray(names);

        // 기존 결과 제거
        randomResult.replaceChildren();

        const list = document.createElement("ol");

        shuffled.forEach(function (name) {

            const item = document.createElement("li");

            item.textContent = name;

            list.appendChild(item);
        });

        randomResult.appendChild(list);
    }

    randomBtn.addEventListener("click", generateRandomOrder);


    // ========================================
    // 4. 팀 구성하기
    // ========================================

    const teamInput = document.getElementById("teamInput");
    const teamCount = document.getElementById("teamCount");
    const teamBtn = document.getElementById("teamBtn");
    const teamResult = document.getElementById("teamResult");

    function generateTeams() {

        const names = getNames(teamInput.value);
        const count = Number(teamCount.value);

        if (names.length < 2) {
            teamResult.textContent =
                "참여자를 2명 이상 입력해 주세요.";
            return;
        }

        if (!Number.isInteger(count) || count < 2) {
            teamResult.textContent =
                "올바른 팀 개수를 선택해 주세요.";
            return;
        }

        if (count > names.length) {
            teamResult.textContent =
                "팀 개수가 참여자 수보다 많습니다.";
            return;
        }

        const shuffled = shuffleArray(names);

        // 팀 개수만큼 빈 배열 생성
        const teams = Array.from(
            { length: count },
            () => []
        );

        // 참여자를 각 팀에 균등하게 배정
        shuffled.forEach(function (name, index) {
            teams[index % count].push(name);
        });

        teamResult.replaceChildren();

        teams.forEach(function (team, index) {

            const teamBox = document.createElement("div");
            teamBox.className = "team-result-item";

            const title = document.createElement("strong");
            title.textContent =
                `${index + 1}팀 (${team.length}명)`;

            const members = document.createElement("p");
            members.textContent = team.join(", ");

            teamBox.appendChild(title);
            teamBox.appendChild(members);

            teamResult.appendChild(teamBox);
        });
    }

    teamBtn.addEventListener("click", generateTeams);


    // ========================================
    // 5. 발표 시간 계산기
    // ========================================

    const speechInput = document.getElementById("speechInput");
    const speechBtn = document.getElementById("speechBtn");
    const speechResult = document.getElementById("speechResult");

    function calculateSpeechTime() {

        const text = speechInput.value.trim();

        if (!text) {
            speechResult.textContent =
                "발표 대본을 입력해 주세요.";
            return;
        }

        const speed = document.querySelector(
            'input[name="speechSpeed"]:checked'
        ).value;

        // 발표 속도별 분당 글자 수
        const speedTable = {
            slow: 250,
            normal: 350,
            fast: 450
        };

        const characters = Array.from(
            text.replace(/\s/g, "")
        ).length;

        // 예상 발표 시간을 초 단위로 계산
        const totalSeconds = Math.ceil(
            (characters / speedTable[speed]) * 60
        );

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        speechResult.textContent =
            `예상 발표 시간: ${minutes}분 ${seconds}초`;
    }

    speechBtn.addEventListener("click", calculateSpeechTime);

    // 발표 속도를 변경하면 결과 자동 갱신
    document.querySelectorAll(
        'input[name="speechSpeed"]'
    ).forEach(function (radio) {

        radio.addEventListener("change", function () {

            if (speechInput.value.trim()) {
                calculateSpeechTime();
            }
        });
    });


    // ========================================
    // 6. 스톱워치
    // ========================================

    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const resetBtn = document.getElementById("resetBtn");

    const stopwatchResult =
        document.getElementById("stopwatchResult");

    const stopwatchStatus =
        document.getElementById("stopwatchStatus");

    let timer = null;
    let startTime = 0;
    let elapsedTime = 0;

    function updateStopwatch() {

        const currentElapsed = timer !== null
            ? elapsedTime + performance.now() - startTime
            : elapsedTime;

        const totalSeconds = Math.floor(
            currentElapsed / 1000
        );

        const hours = Math.floor(totalSeconds / 3600);

        const minutes = Math.floor(
            (totalSeconds % 3600) / 60
        );

        const seconds = totalSeconds % 60;

        stopwatchResult.textContent =
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }

    // 시작 버튼
    startBtn.addEventListener("click", function () {

        // 중복 실행 방지
        if (timer !== null) {
            return;
        }

        startTime = performance.now();

        timer = setInterval(updateStopwatch, 100);

        stopwatchStatus.textContent = "측정 중";

        startBtn.disabled = true;
        stopBtn.disabled = false;
    });

    // 정지 버튼
    stopBtn.addEventListener("click", function () {

        if (timer === null) {
            return;
        }

        elapsedTime += performance.now() - startTime;

        clearInterval(timer);
        timer = null;

        updateStopwatch();

        stopwatchStatus.textContent = "일시 정지";

        startBtn.disabled = false;
        stopBtn.disabled = true;
    });

    // 초기화 버튼
    resetBtn.addEventListener("click", function () {

        clearInterval(timer);

        timer = null;
        startTime = 0;
        elapsedTime = 0;

        updateStopwatch();

        stopwatchStatus.textContent = "측정 대기 중";

        startBtn.disabled = false;
        stopBtn.disabled = true;
    });

    stopBtn.disabled = true;


    // ========================================
    // 7. BMI 계산기
    // ========================================

    const heightInput = document.getElementById("heightInput");
    const weightInput = document.getElementById("weightInput");
    const bmiBtn = document.getElementById("bmiBtn");
    const bmiResult = document.getElementById("bmiResult");

    function calculateBMI() {

        const height = heightInput.valueAsNumber;
        const weight = weightInput.valueAsNumber;

        // 빈 값, 음수 및 비정상적인 입력값 확인
        if (
            !Number.isFinite(height) ||
            !Number.isFinite(weight) ||
            height <= 0 ||
            weight <= 0
        ) {
            bmiResult.textContent =
                "키와 몸무게를 올바르게 입력해 주세요.";
            return;
        }

        if (height < 50 || height > 250 ||
            weight < 10 || weight > 400) {

            bmiResult.textContent =
                "키와 몸무게의 입력 범위를 확인해 주세요.";

            return;
        }

        // cm를 m로 변환
        const heightMeter = height / 100;

        // BMI 공식
        const bmi = weight / (heightMeter ** 2);

        let category;

        // 국내 성인 BMI 분류 기준
        if (bmi < 18.5) {
            category = "저체중";
        } else if (bmi < 23) {
            category = "정상";
        } else if (bmi < 25) {
            category = "비만 전 단계";
        } else if (bmi < 30) {
            category = "1단계 비만";
        } else if (bmi < 35) {
            category = "2단계 비만";
        } else {
            category = "3단계 비만";
        }

        bmiResult.replaceChildren();

        const value = document.createElement("strong");
        value.className = "large-number";
        value.textContent = bmi.toFixed(2);

        const description = document.createElement("p");
        description.textContent = category;

        const notice = document.createElement("small");
        notice.textContent =
            "성인 기준 참고 지표이며 의학적 진단은 아닙니다.";

        bmiResult.appendChild(value);
        bmiResult.appendChild(description);
        bmiResult.appendChild(notice);
    }

    bmiBtn.addEventListener("click", calculateBMI);


    // ========================================
    // 8. 준비물 체크리스트
    // ========================================

    const checklistInput =
        document.getElementById("checklistInput");

    const checklistBtn =
        document.getElementById("checklistBtn");

    const checklistItems =
        document.getElementById("checklistItems");

    const checklistResult =
        document.getElementById("checklistResult");

    let checklistId = 0;

    // 체크된 항목 개수 계산
    function updateChecklist() {

        const total = checklistItems.querySelectorAll(
            'input[type="checkbox"]'
        ).length;

        const completed = checklistItems.querySelectorAll(
            'input[type="checkbox"]:checked'
        ).length;

        if (total > 0 && completed === total) {

            checklistResult.textContent =
                `완료: ${completed} / ${total} - 준비 완료!`;

        } else {

            checklistResult.textContent =
                `완료: ${completed} / ${total}`;
        }
    }

    // 준비물 추가
    function addChecklistItem() {

        const text = checklistInput.value.trim();

        if (!text) {
            checklistResult.textContent =
                "추가할 준비물을 입력해 주세요.";
            return;
        }

        checklistId++;

        const item = document.createElement("div");
        item.className = "checklist-row";

        const label = document.createElement("label");
        label.className = "check-item";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.id = `checklistNew${checklistId}`;

        label.htmlFor = checkbox.id;

        const span = document.createElement("span");
        span.textContent = text;

        label.appendChild(checkbox);
        label.appendChild(span);

        // 삭제 버튼 생성
        const deleteBtn = document.createElement("button");

        deleteBtn.type = "button";
        deleteBtn.id = `checklistDelete${checklistId}`;
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "삭제";

        deleteBtn.addEventListener("click", function () {

            item.remove();

            updateChecklist();
        });

        item.appendChild(label);
        item.appendChild(deleteBtn);

        checklistItems.appendChild(item);

        // 입력창 비우기
        checklistInput.value = "";

        updateChecklist();

        checklistInput.focus();
    }

    // 추가 버튼 클릭
    checklistBtn.addEventListener("click", addChecklistItem);

    // Enter 키로 준비물 추가
    checklistInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            addChecklistItem();
        }
    });

    // 기존 항목 및 새롭게 추가된 항목 체크 감지
    checklistItems.addEventListener("change", updateChecklist);

    updateChecklist();


    // ========================================
    // 초기 실행 확인
    // ========================================

    console.log("Student Toolkit 기능 연결 완료");

});
