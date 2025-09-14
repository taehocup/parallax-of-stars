class TeacherMBTITest {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        this.questions = [
            {
                text: "새 학기 첫날, 새로운 학생들을 만날 때 어떤 기분이 드나요?",
                A: { text: "설레고 흥미진진하다. 빨리 아이들과 친해지고 싶다.", type: "E" },
                B: { text: "약간 긴장되지만, 차근차근 알아가는 게 좋다.", type: "I" }
            },
            {
                text: "수업 준비를 할 때 주로 어떤 방식을 선호하시나요?",
                A: { text: "실제 사례와 구체적인 예시를 많이 준비한다.", type: "S" },
                B: { text: "전체적인 개념과 이론적 배경을 중점적으로 준비한다.", type: "N" }
            },
            {
                text: "학생이 잘못된 행동을 했을 때 어떻게 대응하시나요?",
                A: { text: "규칙과 원칙에 따라 일관성 있게 지도한다.", type: "T" },
                B: { text: "학생의 상황과 감정을 먼저 고려해서 대화한다.", type: "F" }
            },
            {
                text: "하루 수업 스케줄을 계획할 때 어떤 스타일인가요?",
                A: { text: "시간별로 세세하게 계획하고 그대로 진행한다.", type: "J" },
                B: { text: "큰 틀만 잡고 상황에 따라 유연하게 조정한다.", type: "P" }
            },
            {
                text: "교사 회의에서 의견을 나누는 방식은?",
                A: { text: "먼저 발언하며 적극적으로 의견을 제시한다.", type: "E" },
                B: { text: "다른 선생님들의 의견을 듣고 신중하게 발언한다.", type: "I" }
            },
            {
                text: "새로운 교육 방법을 접했을 때의 반응은?",
                A: { text: "실제로 어떻게 적용할지 구체적인 방법부터 생각한다.", type: "S" },
                B: { text: "이 방법의 교육철학과 가능성에 대해 먼저 생각한다.", type: "N" }
            },
            {
                text: "학생 평가를 할 때 중요하게 생각하는 것은?",
                A: { text: "객관적이고 공정한 기준으로 평가한다.", type: "T" },
                B: { text: "학생 개개인의 노력과 성장과정을 고려한다.", type: "F" }
            },
            {
                text: "학교 행사를 준비할 때의 스타일은?",
                A: { text: "미리미리 계획을 세우고 체크리스트를 만든다.", type: "J" },
                B: { text: "큰 방향만 정하고 진행하면서 세부사항을 결정한다.", type: "P" }
            },
            {
                text: "쉬는 시간에 주로 어떻게 보내시나요?",
                A: { text: "다른 선생님들과 이야기하거나 아이들과 함께한다.", type: "E" },
                B: { text: "혼자 조용히 다음 수업을 준비하거나 휴식한다.", type: "I" }
            },
            {
                text: "수업 중 예상치 못한 질문을 받았을 때?",
                A: { text: "알고 있는 사실과 경험을 바탕으로 답변한다.", type: "S" },
                B: { text: "질문의 의도를 파악하고 창의적으로 접근한다.", type: "N" }
            },
            {
                text: "학급 규칙을 정할 때 어떤 방식을 선호하나요?",
                A: { text: "명확한 기준과 결과를 제시한다.", type: "T" },
                B: { text: "학생들의 의견을 듣고 함께 만들어간다.", type: "F" }
            },
            {
                text: "시험 일정이나 과제 마감일을 정할 때?",
                A: { text: "미리 정해서 학생들에게 공지하고 지킨다.", type: "J" },
                B: { text: "상황을 보고 유연하게 조정할 수 있도록 한다.", type: "P" }
            },
            {
                text: "동료 교사들과의 관계에서는?",
                A: { text: "먼저 다가가서 친분을 쌓는 편이다.", type: "E" },
                B: { text: "필요할 때 도움을 요청하는 편이다.", type: "I" }
            },
            {
                text: "교육과정을 계획할 때 중점을 두는 것은?",
                A: { text: "학습 목표 달성과 실질적인 능력 향상", type: "S" },
                B: { text: "학생들의 창의성과 사고력 개발", type: "N" }
            },
            {
                text: "학부모와 상담할 때의 접근 방식은?",
                A: { text: "객관적인 자료와 사실을 바탕으로 설명한다.", type: "T" },
                B: { text: "학부모의 마음을 공감하며 대화한다.", type: "F" }
            },
            {
                text: "한 학기를 마무리할 때?",
                A: { text: "계획했던 것들이 얼마나 달성되었는지 점검한다.", type: "J" },
                B: { text: "예상치 못했던 좋은 경험들을 되돌아본다.", type: "P" }
            },
            {
                text: "교사 연수나 워크샵에서는?",
                A: { text: "다른 참가자들과 적극적으로 네트워킹한다.", type: "E" },
                B: { text: "내용에 집중하며 개인적으로 학습한다.", type: "I" }
            },
            {
                text: "수업 자료를 준비할 때?",
                A: { text: "검증된 자료와 교과서 중심으로 준비한다.", type: "S" },
                B: { text: "다양한 관점의 자료를 찾아 재구성한다.", type: "N" }
            },
            {
                text: "학생들의 갈등 상황을 중재할 때?",
                A: { text: "사실관계를 명확히 하고 공정하게 해결한다.", type: "T" },
                B: { text: "각자의 입장을 이해하고 화해할 수 있도록 돕는다.", type: "F" }
            },
            {
                text: "새로운 학년도를 준비할 때?",
                A: { text: "년간 계획을 세우고 월별 목표를 구체화한다.", type: "J" },
                B: { text: "큰 방향을 정하고 상황에 맞춰 조정해나간다.", type: "P" }
            }
        ];

        this.mbtiTypes = {
            ISTJ: {
                name: "신중한 교육자",
                description: "체계적이고 책임감 있는 교육 방식을 통해 학생들에게 안정적인 학습 환경을 제공합니다.",
                teacherTraits: [
                    "규칙과 절차를 중시하여 일관성 있는 교실 운영",
                    "계획적이고 체계적인 수업 진행",
                    "학생들의 기초 실력 향상에 집중",
                    "꼼꼼하고 정확한 학습 지도"
                ]
            },
            ISFJ: {
                name: "보살피는 교육자",
                description: "학생 개개인에 대한 관심과 배려로 따뜻한 교실 분위기를 만드는 교사입니다.",
                teacherTraits: [
                    "학생들의 개별적 필요에 민감하게 반응",
                    "조화로운 교실 분위기 조성",
                    "학습 부진 학생에 대한 세심한 배려",
                    "안정적이고 지지적인 학습 환경 제공"
                ]
            },
            INFJ: {
                name: "영감을 주는 교육자",
                description: "학생들의 잠재력을 발견하고 성장시키는 것에 열정을 가진 교사입니다.",
                teacherTraits: [
                    "학생들의 숨은 재능과 가능성 발견",
                    "창의적이고 의미 있는 학습 활동 설계",
                    "개별 학생의 성장에 대한 장기적 관심",
                    "교육의 본질적 가치 추구"
                ]
            },
            INTJ: {
                name: "전략적 교육자",
                description: "체계적인 계획과 혁신적인 방법으로 효과적인 교육을 실현하는 교사입니다.",
                teacherTraits: [
                    "장기적 관점에서의 교육과정 설계",
                    "학습 효과를 높이는 혁신적 방법 모색",
                    "논리적이고 체계적인 지식 전달",
                    "자기주도 학습 능력 개발에 집중"
                ]
            },
            ISTP: {
                name: "실용적 교육자",
                description: "실무 경험과 실제 적용에 중점을 둔 실용적인 교육을 제공하는 교사입니다.",
                teacherTraits: [
                    "실습과 체험 중심의 수업 운영",
                    "문제 해결 능력 개발에 집중",
                    "유연하고 적응적인 교수 방법",
                    "실질적이고 현실적인 학습 내용 제공"
                ]
            },
            ISFP: {
                name: "창의적 교육자",
                description: "학생들의 개성을 존중하며 창의적 표현을 격려하는 교사입니다.",
                teacherTraits: [
                    "학생 개개인의 개성과 특성 인정",
                    "예술적이고 창의적인 활동 활용",
                    "자유롭고 유연한 학습 분위기 조성",
                    "학생들의 자기표현 능력 개발"
                ]
            },
            INFP: {
                name: "열정적 교육자",
                description: "교육에 대한 신념과 가치관을 바탕으로 의미 있는 학습을 추구하는 교사입니다.",
                teacherTraits: [
                    "교육의 의미와 가치 강조",
                    "학생들의 꿈과 비전 발견 도움",
                    "인성과 품성 교육에 중점",
                    "개별 학생과의 깊은 소통"
                ]
            },
            INTP: {
                name: "탐구하는 교육자",
                description: "지식에 대한 호기심과 탐구정신으로 학생들의 사고력을 기르는 교사입니다.",
                teacherTraits: [
                    "논리적 사고력과 분석력 개발",
                    "질문과 토론을 통한 탐구 학습",
                    "새로운 이론과 방법에 대한 개방성",
                    "학문적 깊이 있는 내용 전달"
                ]
            },
            ESTP: {
                name: "활동적 교육자",
                description: "역동적이고 참여적인 수업으로 학생들의 적극적인 참여를 이끄는 교사입니다.",
                teacherTraits: [
                    "활발하고 역동적인 수업 진행",
                    "실시간 피드백과 상호작용",
                    "체험과 활동 중심의 학습",
                    "즉흥적이고 유연한 대응"
                ]
            },
            ESFP: {
                name: "즐거운 교육자",
                description: "밝고 긍정적인 에너지로 학습을 즐거운 경험으로 만드는 교사입니다.",
                teacherTraits: [
                    "즐겁고 활기찬 교실 분위기",
                    "학생들과의 친근하고 따뜻한 관계",
                    "재미있고 흥미로운 수업 방식",
                    "학생들의 감정과 동기 고려"
                ]
            },
            ENFP: {
                name: "격려하는 교육자",
                description: "학생들의 가능성을 믿고 격려하며 새로운 도전을 응원하는 교사입니다.",
                teacherTraits: [
                    "학생들의 잠재력과 가능성 발견",
                    "창의적이고 혁신적인 수업 방법",
                    "열정적이고 격려하는 지도",
                    "다양한 관점과 아이디어 수용"
                ]
            },
            ENTP: {
                name: "도전적 교육자",
                description: "새로운 아이디어와 방법을 통해 학생들의 창의적 사고를 자극하는 교사입니다.",
                teacherTraits: [
                    "창의적이고 혁신적인 교수법 개발",
                    "토론과 논쟁을 통한 사고력 개발",
                    "다양한 관점의 학습 자료 활용",
                    "변화와 개선에 대한 적극성"
                ]
            },
            ESTJ: {
                name: "체계적 교육자",
                description: "명확한 목표와 체계적인 방법으로 효율적인 교육을 실현하는 교사입니다.",
                teacherTraits: [
                    "명확한 학습 목표와 기준 제시",
                    "체계적이고 조직적인 수업 운영",
                    "효율적인 시간 관리와 진도 운영",
                    "성과 중심의 평가와 피드백"
                ]
            },
            ESFJ: {
                name: "협력적 교육자",
                description: "학생들 간의 협력과 소통을 중시하며 공동체 의식을 기르는 교사입니다.",
                teacherTraits: [
                    "협력적 학습 환경 조성",
                    "학생들 간의 관계 형성 지원",
                    "배려와 이해를 바탕으로 한 지도",
                    "학급 공동체 의식 함양"
                ]
            },
            ENFJ: {
                name: "리더십 교육자",
                description: "학생들의 성장과 발전을 이끌며 리더십을 기르는 것에 중점을 두는 교사입니다.",
                teacherTraits: [
                    "학생들의 리더십 개발에 집중",
                    "감동과 영감을 주는 수업 진행",
                    "개별 학생의 성장 과정에 관심",
                    "긍정적 변화와 발전을 격려"
                ]
            },
            ENTJ: {
                name: "비전 제시 교육자",
                description: "명확한 비전과 목표를 제시하여 학생들의 성취를 이끄는 교사입니다.",
                teacherTraits: [
                    "명확한 비전과 목표 제시",
                    "성과와 성취를 중시하는 지도",
                    "효과적인 학습 전략 개발",
                    "학생들의 잠재력 최대 발휘 지원"
                ]
            }
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.showScreen('start-screen');
    }

    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startTest();
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restart();
        });

        document.getElementById('save-result-btn').addEventListener('click', () => {
            this.saveResult();
        });

        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectAnswer(e.target.dataset.type);
            });
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    startTest() {
        this.currentQuestionIndex = 0;
        this.answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        this.showScreen('test-screen');
        this.displayQuestion();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];

        document.getElementById('question-text').textContent = question.text;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;

        const answerBtns = document.querySelectorAll('.answer-btn');
        answerBtns[0].textContent = question.A.text;
        answerBtns[0].dataset.type = question.A.type;
        answerBtns[1].textContent = question.B.text;
        answerBtns[1].dataset.type = question.B.type;

        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress').style.width = progress + '%';
    }

    selectAnswer(answerType) {
        this.answers[answerType]++;
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < this.questions.length) {
            setTimeout(() => {
                this.displayQuestion();
            }, 300);
        } else {
            setTimeout(() => {
                this.showResult();
            }, 500);
        }
    }

    calculateMBTI() {
        let result = '';
        result += this.answers.E > this.answers.I ? 'E' : 'I';
        result += this.answers.S > this.answers.N ? 'S' : 'N';
        result += this.answers.T > this.answers.F ? 'T' : 'F';
        result += this.answers.J > this.answers.P ? 'J' : 'P';
        return result;
    }

    showResult() {
        const mbtiType = this.calculateMBTI();
        const typeInfo = this.mbtiTypes[mbtiType];

        this.showScreen('result-screen');

        document.getElementById('mbti-type').textContent = mbtiType;
        document.getElementById('mbti-description').innerHTML =
            `<h3>${typeInfo.name}</h3><p>${typeInfo.description}</p>`;

        const teacherCharacteristics = typeInfo.teacherTraits
            .map(trait => `<div class="trait-item">✓ ${trait}</div>`)
            .join('');
        document.getElementById('teacher-characteristics').innerHTML = teacherCharacteristics;

        this.displayDimensionChart();
    }

    displayDimensionChart() {
        const dimensions = [
            { label: '외향(E) vs 내향(I)', eScore: this.answers.E, iScore: this.answers.I },
            { label: '감각(S) vs 직관(N)', sScore: this.answers.S, nScore: this.answers.N },
            { label: '사고(T) vs 감정(F)', tScore: this.answers.T, fScore: this.answers.F },
            { label: '판단(J) vs 인식(P)', jScore: this.answers.J, pScore: this.answers.P }
        ];

        const chartHTML = dimensions.map(dim => {
            const total = 5;
            const leftScore = Object.values(dim)[1];
            const rightScore = Object.values(dim)[2];
            const leftPercentage = (leftScore / total) * 100;
            const rightPercentage = (rightScore / total) * 100;

            return `
                <div class="dimension-item">
                    <div class="dimension-label">${dim.label}</div>
                    <div class="dimension-bar">
                        <div class="dimension-fill" style="width: ${leftPercentage > rightPercentage ? leftPercentage : rightPercentage}%"></div>
                    </div>
                    <div class="dimension-score">${leftScore}:${rightScore}</div>
                </div>
            `;
        }).join('');

        document.getElementById('dimension-chart').innerHTML = chartHTML;
    }

    restart() {
        this.showScreen('start-screen');
    }

    saveResult() {
        const mbtiType = this.calculateMBTI();
        const typeInfo = this.mbtiTypes[mbtiType];
        const date = new Date().toLocaleDateString('ko-KR');

        const resultText = `
교사용 MBTI 테스트 결과 (${date})
============================
MBTI 유형: ${mbtiType} (${typeInfo.name})

설명: ${typeInfo.description}

교사로서의 특징:
${typeInfo.teacherTraits.map(trait => `• ${trait}`).join('\n')}

차원별 점수:
• 외향(E): ${this.answers.E} vs 내향(I): ${this.answers.I}
• 감각(S): ${this.answers.S} vs 직관(N): ${this.answers.N}
• 사고(T): ${this.answers.T} vs 감정(F): ${this.answers.F}
• 판단(J): ${this.answers.J} vs 인식(P): ${this.answers.P}
        `;

        const blob = new Blob([resultText], { type: 'text/plain;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `MBTI_결과_${mbtiType}_${date.replace(/\//g, '')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        alert('결과가 파일로 저장되었습니다!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TeacherMBTITest();
});