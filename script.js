/* ==================================================
   GOOGLE APPS SCRIPT
================================================== */

const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbxmdVQ5MNdkPLJ5EncCGmLSJl-FDDg86UX3LftYVeS2Fm4pHosQh6uhPu3yBTTjTsLw/exec";


/* ==================================================
   ELEMENT
================================================== */

const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");

const envelope = document.getElementById("envelope");

const restartBtn = document.getElementById("restartBtn");

const bgm = document.getElementById("bgm");

const hugBtn = document.getElementById("hugBtn");

const meterFill = document.getElementById("meterFill");

const meterValue = document.getElementById("meterValue");

const message = document.getElementById("message");

const sendAnswerBtn =
    document.getElementById("sendAnswerBtn");


/* ==================================================
   VARIABLE
================================================== */

let currentPage = 1;

let selectedAnswer = "";


/* ==================================================
   SHOW PAGE
================================================== */

function showPage(id) {

    pages.forEach(page => {

        page.classList.remove("active");

    });


    const target = document.getElementById(id);

    if (target) {

        target.classList.add("active");

    }

}


/* ==================================================
   MUSIC
================================================== */

document.body.addEventListener("click", () => {

    if (bgm) {

        bgm.play().catch(() => {});

    }

}, { once: true });


/* ==================================================
   PAGE 1 → PAGE 2
================================================== */

if (startBtn) {

    startBtn.addEventListener("click", () => {

        showPage("page2");

    });

}


/* ==================================================
   PAGE 2 → PAGE 3
================================================== */

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.classList.add("open");


        if (meterFill) {

            meterFill.style.width = "25%";

        }


        if (meterValue) {

            meterValue.textContent = "25%";

        }


        setTimeout(() => {

            showPage("page3");

        }, 1200);

    });

}


/* ==================================================
   PAGE 3 → PAGE 4 → PAGE 5 → PAGE 8
================================================== */

const nextBtns =
    document.querySelectorAll(".next");


nextBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {


        /* PAGE 3 */

        if (index === 0) {

            showPage("page4");

            return;

        }


        /* PAGE 4 */

        if (index === 1) {

            showPage("page5");

            return;

        }


        /* PAGE 5 → PAGE 8 */

        if (index === 2) {

            showPage("page8");

            return;

        }

    });

});


/* ==================================================
   PILIH JAWABAN YES / NO
================================================== */

function chooseAnswer(answer) {

    selectedAnswer = answer;


    console.log("Jawaban dipilih:", selectedAnswer);


    /* Sembunyikan pertanyaan */

    const questionContent =
        document.getElementById("questionContent");

    if (questionContent) {

        questionContent.style.display = "none";

    }


    /* Tampilkan message box */

    const messageBox =
        document.getElementById("messageBox");

    if (messageBox) {

        messageBox.style.display = "block";

    }


    /* Tampilkan jawaban */

    const selectedAnswerDisplay =
        document.getElementById("selectedAnswerDisplay");

    if (selectedAnswerDisplay) {

        selectedAnswerDisplay.textContent =
            "Jawaban kamu: " + selectedAnswer;

    }

}


/* ==================================================
   KIRIM JAWABAN
================================================== */

function sendAnswer() {


    /* ==========================================
       CEK JAWABAN
    ========================================== */

    if (selectedAnswer === "") {

        alert(
            "Pilih YES atau NO dulu yaa 🥺❤️"
        );

        return;

    }


    /* ==========================================
       AMBIL PESAN
    ========================================== */

    const messageInput =
        document.getElementById("message");


    const pesan =
        messageInput
            ? messageInput.value.trim()
            : "";


    /* ==========================================
       PESAN BOLEH KOSONG
       ========================================== */

    /*
       Sengaja tidak diwajibkan.
       Jadi dia tetap bisa mengirim
       hanya YES / NO.
    */


    /* ==========================================
       TOMBOL LOADING
    ========================================== */

    if (sendAnswerBtn) {

        sendAnswerBtn.disabled = true;

        sendAnswerBtn.textContent =
            "Mengirim... 💌";

    }


    /* ==========================================
       DATA
    ========================================== */

    const formData =
        new URLSearchParams();


    formData.append(
        "pilihan",
        selectedAnswer
    );


    formData.append(
        "pesan",
        pesan
    );


    /* ==========================================
       KIRIM KE GOOGLE SHEET
    ========================================== */

    fetch(GOOGLE_SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        headers: {

            "Content-Type":
                "application/x-www-form-urlencoded"

        },

        body: formData.toString()

    })


    .then(() => {


        console.log(
            "Data berhasil dikirim."
        );


        /* ==================================
           SEMBUNYIKAN MESSAGE BOX
        ================================== */

        const messageBox =
            document.getElementById("messageBox");


        if (messageBox) {

            messageBox.style.display = "none";

        }


        /* ==================================
           TAMPILKAN SUCCESS
        ================================== */

        const answerSuccess =
            document.getElementById("answerSuccess");


        if (answerSuccess) {

            answerSuccess.style.display = "block";

        }


        /* ==================================
           EFEK HATI
        ================================== */

        heartRain();


        /* ==================================
           RESET TOMBOL
        ================================== */

        if (sendAnswerBtn) {

            sendAnswerBtn.disabled = false;

            sendAnswerBtn.textContent =
                "Kirim Jawaban 💌";

        }

    })


    .catch(error => {


        console.error(
            "Gagal mengirim:",
            error
        );


        alert(
            "Jawaban gagal dikirim 😭\nCoba lagi yaa."
        );


        if (sendAnswerBtn) {

            sendAnswerBtn.disabled = false;

            sendAnswerBtn.textContent =
                "Kirim Jawaban 💌";

        }

    });

}


/* ==================================================
   HEART RAIN
================================================== */

function heartRain() {

    for (
        let i = 0;
        i < 80;
        i++
    ) {

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}


/* ==================================================
   CREATE HEART
================================================== */

function createHeart() {

    const heart =
        document.createElement("div");


    heart.className =
        "heart";


    heart.innerHTML =
        "💗";


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (18 + Math.random() * 22) + "px";


    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";


    document.body.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 9000);

}


/* ==================================================
   FLOATING HEARTS
================================================== */

setInterval(() => {

    createHeart();

}, 1200);


/* ==================================================
   HUG BUTTON
================================================== */

if (hugBtn) {

    hugBtn.addEventListener("click", () => {


        for (
            let i = 0;
            i < 30;
            i++
        ) {

            setTimeout(
                createHeart,
                i * 60
            );

        }


        alert(
            "Makasih ya sayang... Aku bakal berusaha jadi lebih baik 🤍"
        );

    });

}


/* ==================================================
   RESTART
================================================== */

if (restartBtn) {

    restartBtn.addEventListener("click", () => {


        /* RESET */

        selectedAnswer = "";

        currentPage = 1;


        /* RESET AMPL0P */

        if (envelope) {

            envelope.classList.remove("open");

        }


        /* RESET METER */

        if (meterFill) {

            meterFill.style.width = "0%";

        }


        if (meterValue) {

            meterValue.textContent = "0%";

        }


        /* RESET MESSAGE */

        if (message) {

            message.value = "";

        }


        /* TAMPILKAN PERTANYAAN */

        const questionContent =
            document.getElementById("questionContent");


        if (questionContent) {

            questionContent.style.display =
                "block";

        }


        /* SEMBUNYIKAN MESSAGE */

        const messageBox =
            document.getElementById("messageBox");


        if (messageBox) {

            messageBox.style.display =
                "none";

        }


        /* SEMBUNYIKAN SUCCESS */

        const answerSuccess =
            document.getElementById("answerSuccess");


        if (answerSuccess) {

            answerSuccess.style.display =
                "none";

        }


        /* KEMBALI KE PAGE 1 */

        showPage("page1");

    });

}