
const questions = [
    // صح وخطأ
    {
        q: "التربية بمعناها الضيق تشمل جميع العمليات الاجتماعية والفردية التي يمر بها الإنسان مدى الحياة.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "المعنى الضيق يقتصر على التعليم والمدرسة، أما المعنى الواسع فيشمل جميع مراحل الحياة."
    },
    {
        q: "كلمة بيداغوجيا (Pedagogy) ذات أصل إغريقي تتكون من مقطعين يعنيان توجيه الأطفال وقيادتهم.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "Paidos تعني طفل، وAgogie تعني قيادة وتوجيه."
    },
    {
        q: "التراث الثقافي ينتقل من جيل إلى جيل بالوراثة البيولوجية كما ينتقل لون العينين.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "التراث الثقافي مكتسب بالمعيشة والتربية وليس بالوراثة."
    },
    {
        q: "من مظاهر تطور مفهوم التربية انتقالها من الجهود المبعثرة إلى الجهد المنظم ومن تعليم الصفوة إلى قيام الدولة.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "هذا من مظاهر تطور مفهوم التربية."
    },
    {
        q: "التربية بالمعنى الاجتماعي تعني الحفاظ على المثل العليا الأخلاقية والدينية المستمدة من تاريخ الأمة.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "هذا تعريف التربية بالمعنى المثالي."
    },
    {
        q: "يرى جون ديوي أن التربية عملية مستمرة لإعادة بناء الخبرة لتوسيع مضمونها الاجتماعي.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "هذا هو مفهوم التربية عند جون ديوي."
    },
    {
        q: "من مآخذ الفكر الغربي على تعريف التربية الخلط بين التربية والتنشئة الاجتماعية وحصر موضوعها أحياناً في الطفل أو الغير.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "من المآخذ الخلط بين التربية والتنشئة الاجتماعية."
    },
    {
        q: "التربية الذاتية لا تُعد من محاور التربية لأن التربية تقتصر على إيصال الآخر إلى كماله.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "التربية الذاتية محور أساسي وليست محصورة في الغير."
    },
    {
        q: "التربية عملية تكاملية تتناول الجوانب الجسمية والعقلية والنفسية والخلقية والروحية معاً.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "التربية تشمل جوانب الإنسان المختلفة بصورة متكاملة."
    },
    {
        q: "التربية ثابتة لا تتغير باختلاف الزمان والمكان أو تطور المجتمعات.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "التربية عملية متغيرة ومتطورة تتأثر بالزمان والمكان."
    },
    {
        q: "من آثار التربية على الفرد مساعدته على التحول من الاتكالية والاعتمادية إلى الاستقلالية.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "تساعد التربية الفرد على الاستقلالية."
    },
    {
        q: "مقارنة الطفل بالآخرين إيجاباً أو سلباً من مبادئ التربية السليمة لتعزيز ثقته بنفسه.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "المقارنة تضعف ثقة الطفل بنفسه."
    },
    {
        q: "الاتصال بالطفل يبدأ مبكراً ويشمل الشعور بالأمان والثقة والحوار المستمر.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "الاتصال المبكر والحوار يعززان الأمان والثقة."
    },
    {
        q: "التعليم أعم وأشمل من التربية والتربية جزء من عملية التعليم.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "التربية أعم وأشمل، والتعليم جزء منها."
    },
    {
        q: "ارتفاع نسبة التعليم وحده يضمن اختفاء الجرائم والفساد دون وجود بعد تربوي وأخلاقي.",
        options: ["صح", "خطأ"],
        answer: 1,
        explanation: "المعلومات وحدها لا تكفي دون تهذيب سلوكي وقيمي."
    },
    {
        q: "التربية غاية سامية، بينما قد يُستخدم التعليم أحياناً لأغراض غير سامية.",
        options: ["صح", "خطأ"],
        answer: 0,
        explanation: "التربية غاية سامية والتعليم قد يستخدم لأغراض مختلفة."
    },

    // اختيار من متعدد
    {
        q: "أطراف العملية التربوية الثلاثة هي:",
        options: ["المعلم والمنهج والكتاب", "المربي والمتربي والوسط", "الأسرة والمدرسة والإعلام", "الطالب والمدير والمجتمع"],
        answer: 1,
        explanation: "أطراف العملية التربوية هي المربي والمتربي والوسط."
    },
    {
        q: "شبّه بستالوتزي التربية الصحيحة بـ:",
        options: ["البناء الحجري", "الشجرة المثمرة بجانب مياه جارية", "الآلة الدقيقة", "الكتاب المفتوح"],
        answer: 1,
        explanation: "شبّه التربية الصحيحة بالشجرة المثمرة بجانب مياه جارية."
    },
    {
        q: "أقرب المفاهيم شمولاً للإنسان روحياً ومادياً هو المفهوم:",
        options: ["النفعي", "المادي", "الإسلامي", "الميكانيكي"],
        answer: 2,
        explanation: "المفهوم الإسلامي يجمع بين الجوانب الروحية والمادية."
    },
    {
        q: "من خصائص التربية التي تعني أنها لا تنتهي بمرحلة عمرية:",
        options: ["الفردية", "التخصصية", "الاستمرارية", "المرحلية"],
        answer: 2,
        explanation: "الاستمرارية تعني استمرار التربية طوال الحياة."
    },
    {
        q: "تُعد التربية على مستوى المجتمع عاملاً مهماً في:",
        options: ["عزل الأفراد", "إلغاء التراث", "التنمية الاقتصادية والاجتماعية والتماسك", "تقليل المشاركة"],
        answer: 2,
        explanation: "التربية تساعد في التنمية والتماسك الاجتماعي."
    },
    {
        q: "المبدأ التربوي الذي يرتبط بتوفير بيئة حسية وحركية تثير حب الاستطلاع هو:",
        options: ["التلقين", "وسط يشجع على النمو", "العقاب الفوري", "الجمود"],
        answer: 1,
        explanation: "الوسط المشجع على النمو يثير حب الاستطلاع."
    },
    {
        q: "العنصر الذي يركز على تنمية العقل واكتساب المعارف والمهارات المهنية هو:",
        options: ["الفطرة", "التعليم", "الوراثة", "الصدفة"],
        answer: 1,
        explanation: "التعليم يهتم بالمعارف والمهارات."
    },
    {
        q: "الفرع الذي يطبق مبادئ علم النفس ونظرياته في التدريس والتقويم هو:",
        options: ["علم الاجتماع الحضري", "علم النفس التربوي", "التاريخ السياسي", "الاقتصاد الكلي"],
        answer: 1,
        explanation: "علم النفس التربوي يطبق مبادئ علم النفس في التعليم."
    },
    {
        q: "تستمد التربية من الفلسفة تحديد:",
        options: ["مواعيد الامتحانات", "القيم وحقيقة الوجود وقيمة المعرفة", "تركيب الخلايا", "أسعار الصرف"],
        answer: 1,
        explanation: "الفلسفة تحدد القيم وحقيقة الوجود والمعرفة."
    },
    {
        q: "العلم الذي يدرس سمات الحياة الاجتماعية والثقافية وتطور المجتمعات وعلاقته بالتربية هو:",
        options: ["الفيزياء", "الأنثروبولوجيا (علم الإنسان)", "الجغرافيا الطبيعية", "الهندسة"],
        answer: 1,
        explanation: "الأنثروبولوجيا هي علم الإنسان."
    },
    {
        q: "يساعد البعد التاريخي في التربية على:",
        options: ["تجاهل الماضي", "فهم تطور المفاهيم وتجنب أخطاء السابقين", "إلغاء التخطيط", "حصر التعلم في الحفظ"],
        answer: 1,
        explanation: "يساعد التاريخ على فهم التطور والاستفادة من تجارب السابقين."
    },
    {
        q: "يرتبط الاتجاه البيولوجي في التربية بشكل وثيق بـ:",
        options: ["قوانين العرض والطلب", "النمو والتكيف العضوي مع البيئة", "النظم القانونية", "البلاغة"],
        answer: 1,
        explanation: "الاتجاه البيولوجي يرتبط بالنمو والتكيف العضوي."
    },
    {
        q: "العلم الذي يكشف العلاقات بين العمليات الاجتماعية والعمليات التربوية هو:",
        options: ["علم الاجتماع التربوي", "الفلك", "الكيمياء", "التشريح"],
        answer: 0,
        explanation: "علم الاجتماع التربوي يدرس العلاقات بين المجتمع والتربية."
    },
    {
        q: "من المصطلحات الاقتصادية التي دخلت مجال التربية:",
        options: ["الاستقراء والقياس", "العائد والفاقد والتكلفة والاستثمار البشري", "التجريد والمنطق", "الفطرة والغريزة"],
        answer: 1,
        explanation: "هذه مصطلحات اقتصادية تستخدم في المجال التربوي."
    }
];

// عناصر الصفحة
const $ = (id) => document.getElementById(id);

const loginScreen = $("loginScreen");
const examScreen = $("examScreen");
const resultScreen = $("resultScreen");

let currentQuestion = 0;
let studentAnswers = new Array(questions.length).fill(null);
let studentName = "";
let examSubmitted = false;

// بدء الامتحان
$("startBtn").addEventListener("click", startExam);

$("studentName").addEventListener("keydown", function(event) {
    if (event.key === "Enter") startExam();
});

$("studentName").addEventListener("input", function() {
    $("nameError").textContent = "";
});

function startExam() {
    const name = $("studentName").value.trim();

    if (!name) {
        $("nameError").textContent = "من فضلك اكتب اسمك أولاً.";
        $("studentName").focus();
        return;
    }

    studentName = name;
    $("welcomeName").textContent = `الطالب: ${studentName}`;

    loginScreen.classList.add("hidden");
    examScreen.classList.remove("hidden");

    currentQuestion = 0;
    showQuestion();
    window.scrollTo({top: 0, behavior: "smooth"});
}

// عرض السؤال
function showQuestion() {
    const question = questions[currentQuestion];

    $("questionText").textContent = question.q;
    $("questionCounter").textContent =
        `السؤال ${currentQuestion + 1} من ${questions.length}`;

    $("questionType").textContent =
        currentQuestion < 16 ? "صح وخطأ" : "اختيار من متعدد";

    $("questionNumber").textContent =
        String(currentQuestion + 1).padStart(2, "0");

    $("optionsContainer").innerHTML = "";

    question.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.checked = studentAnswers[currentQuestion] === index;

        const text = document.createElement("span");
        text.textContent = option;

        if (radio.checked) {
            label.classList.add("selected");
        }

        radio.addEventListener("change", () => {
            studentAnswers[currentQuestion] = index;
            showQuestion();
        });

        label.append(radio, text);
        $("optionsContainer").appendChild(label);
    });

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    $("progressBar").style.width = `${progress}%`;
    $("progressPercent").textContent = `${Math.round(progress)}%`;

    $("prevBtn").disabled = currentQuestion === 0;

    $("nextBtn").innerHTML =
        currentQuestion === questions.length - 1
            ? "إنهاء الأسئلة ✓"
            : "التالي ❯";
}

// السابق
$("prevBtn").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
        window.scrollTo({top: 0, behavior: "smooth"});
    }
});

// التالي
$("nextBtn").addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
        window.scrollTo({top: 0, behavior: "smooth"});
    } else {
        openFinishModal();
    }
});

// نافذة تأكيد الإنهاء
$("finishBtn").addEventListener("click", openFinishModal);

function openFinishModal() {
    const unanswered =
        studentAnswers.filter(answer => answer === null).length;

    $("modalMessage").textContent = unanswered > 0
        ? `ما زال هناك ${unanswered} سؤال بدون إجابة. هل تريد تسليم الامتحان الآن؟`
        : "هل أنت متأكد أنك تريد تسليم إجاباتك؟";

    $("confirmModal").classList.remove("hidden");
}

$("cancelFinish").addEventListener("click", () => {
    $("confirmModal").classList.add("hidden");
});

$("confirmFinish").addEventListener("click", () => {
    $("confirmModal").classList.add("hidden");
    finishExam();
});

$("confirmModal").addEventListener("click", event => {
    if (event.target === $("confirmModal")) {
        $("confirmModal").classList.add("hidden");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        $("confirmModal").classList.add("hidden");
    }
});

// حساب النتيجة
function finishExam() {
    if (examSubmitted) return;

    examSubmitted = true;

    let correct = 0;

    questions.forEach((question, index) => {
        if (studentAnswers[index] === question.answer) {
            correct++;
        }
    });

    const wrong = questions.length - correct;
    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    $("resultName").textContent = `اسم الطالب: ${studentName}`;
    $("score").textContent = `${correct} / ${questions.length}`;
    $("correctCount").textContent = correct;
    $("wrongCount").textContent = wrong;
    $("percentage").textContent = `${percentage}%`;

    examScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    window.scrollTo({top: 0, behavior: "smooth"});
}

// مراجعة الإجابات
$("reviewBtn").addEventListener("click", () => {
    const container = $("reviewContainer");
    const reviewQuestions = $("reviewQuestions");

    if (!container.classList.contains("hidden")) {
        container.classList.add("hidden");
        $("reviewBtn").textContent = "مراجعة الإجابات";
        return;
    }

    reviewQuestions.innerHTML = "";

    questions.forEach((question, index) => {
        const item = document.createElement("article");
        item.className = "review-item";

        const title = document.createElement("h3");
        title.textContent = `${index + 1}. ${question.q}`;

        const yourAnswer = document.createElement("p");

        yourAnswer.textContent = "إجابتك: " +
            (studentAnswers[index] === null
                ? "لم تتم الإجابة"
                : question.options[studentAnswers[index]]);

        yourAnswer.className =
            studentAnswers[index] === question.answer
                ? "correct"
                : "wrong";

        const correctAnswer = document.createElement("p");
        correctAnswer.className = "correct";
        correctAnswer.textContent =
            `الإجابة الصحيحة: ${question.options[question.answer]}`;

        const explanation = document.createElement("p");
        explanation.textContent =
            `التفسير: ${question.explanation}`;

        item.append(title, yourAnswer, correctAnswer, explanation);
        reviewQuestions.appendChild(item);
    });

    container.classList.remove("hidden");
    $("reviewBtn").textContent = "إخفاء المراجعة";

    container.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// فحص عدد الأسئلة
if (questions.length !== 30) {
    console.error("عدد الأسئلة ليس 30!");
}
