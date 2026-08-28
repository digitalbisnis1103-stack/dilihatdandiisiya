/* ==================================================
   GOOGLE APPS SCRIPT
================================================== */

const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbxmdVQ5MNdkPLJ5EncCGmLSJl-FDDg86UX3LftYVeS2Fm4pHosQh6uhPu3yBTTjTsLw/exec";


/* ==================================================
   ELEMENT
================================================== */

const pages = document.querySelectorAll(".page");

const startBtn =
    document.getElementById("startBtn");

const envelope =
    document.getElementById("envelope");

const restartBtn =
    document.getElementById("restartBtn");

const bgm =
    document.getElementById("bgm");

const hugBtn =
    document.getElementById("hugBtn");

const meterFill =
    document.getElementById("meterFill");

const meterValue =
    document.getElementById("meterValue");

const message =
    document.getElementById("message");

const sendAnswerBtn =
    document.getElementById("sendAnswerBtn");


/* ==================================================
   VARIABLE
================================================== */

let selectedAnswer = "";


/* ==================================================
   SHOW PAGE
================================================== */

function showPage(id) {

    pages.forEach(page => {

        page.classList.remove("active");

    });


    const target =
        document.getElementById(id);


    if (target) {

        target.classList.add("active");

    }

}


/* ==================================================
   MUSIC
   MUSIK DIMULAI SAAT BUKA SURAT
================================================== */

function startMusic() {

    if (!bgm) {
        return;
    }


    bgm.volume = 0.7;


    bgm.play()
        .then(() => {

            console.log("Musik berhasil diputar");

        })
        .catch(error => {

            console.log(
                "Musik tidak bisa diputar:",
                error
            );

        });

}


/* ==================================================
   PAGE 1 → PAGE 2
================================================== */

if (startBtn) {

    startBtn.addEventListener("click", () => {


        /* Nyalakan musik */

        startMusic();


        /* Pindah halaman */

        showPage("page2");

    });

}


/* ==================================================
   PAGE 2 → PAGE 3
================================================== */

if (envelope) {

    envelope.addEventListener("click", () => {


        /* Animasi amplop */

        envelope.classList.add("open");


        /* Meter */

        if (meterFill) {

            meterFill.style.width = "25%";

        }


        if (meterValue) {

            meterValue.textContent = "25%";

        }


        /* Pindah ke Page 3 */

        setTimeout(() => {

            showPage("page3");

        }, 1200);

    });

}


/* ==================================================
   PAGE 3 → PAGE 4
================================================== */

const nextBtns =
    document.querySelectorAll(".next");


nextBtns.forEach((button, index) => {

    button.addEventListener("click", () => {


        /* ==========================================
           TOMBOL NEXT PERTAMA
           PAGE 3 → PAGE 4
        ========================================== */

        if (index === 0) {

            showPage("page4");

            return;

        }


        /* ==========================================
           TOMBOL NEXT KEDUA
           PAGE 4 → PAGE 5
        ========================================== */

        if (index === 1) {

            showPage("page5");

            return;

        }


        /* ==========================================
           TOMBOL NEXT KETIGA
           PAGE 5 → PAGE 8
        ========================================== */

        if (index === 2) {

            showPage("page8");

            return;

        }

    });

});


/* ==================================================
   PILIHAN YES / NO
================================================== */

function chooseAnswer(answer) {

    selectedAnswer = answer;


    console.log(
        "Jawaban dipilih:",
        selectedAnswer
    );


    /* ==========================================
       SEMBUNYIKAN QUESTION
    ========================================== */

    const questionContent =
        document.getElementById("questionContent");


    if (questionContent) {

        questionContent.style.display =
            "none";

    }


    /* ==========================================
       TAMPILKAN MESSAGE BOX
    ========================================== */

    const messageBox =
        document.getElementById("messageBox");


    if (messageBox) {

        messageBox.style.display =
            "block";

    }


    /* ==========================================
       TAMPILKAN JAWABAN
    ========================================== */

    const selectedAnswerDisplay =
        document.getElementById(
            "selectedAnswerDisplay"
        );


    if (selectedAnswerDisplay) {

        selectedAnswerDisplay.textContent =
            "Jawaban kamu: " + selectedAnswer;

    }

}


/* ==================================================
   KIRIM JAWABAN KE GOOGLE SHEET
================================================== */

function sendAnswer() {


    /* ==========================================
       CEK PILIHAN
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


    let pesan = "";


    if (messageInput) {

        pesan =
            messageInput.value.trim();

    }


    /* ==========================================
       MATIKAN TOMBOL SEMENTARA
    ========================================== */

    if (sendAnswerBtn) {

        sendAnswerBtn.disabled = true;

        sendAnswerBtn.textContent =
            "Mengirim... 💌";

    }


    /* ==========================================
       BUAT DATA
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
       KIRIM KE GOOGLE APPS SCRIPT
    ========================================== */

    fetch(GOOGLE_SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        body: formData

    })


    .then(() => {


        console.log(
            "Jawaban sudah dikirim."
        );


        /* ======================================
           SEMBUNYIKAN MESSAGE BOX
        ====================================== */

        const messageBox =
            document.getElementById(
                "messageBox"
            );


        if (messageBox) {

            messageBox.style.display =
                "none";

        }


        /* ======================================
           TAMPILKAN SUCCESS
        ====================================== */

        const answerSuccess =
            document.getElementById(
                "answerSuccess"
            );


        if (answerSuccess) {

            answerSuccess.style.display =
                "block";

        }


        /* ======================================
           HEART RAIN
        ====================================== */

        heartRain();


        /* ======================================
           RESET TOMBOL
        ====================================== */

        if (sendAnswerBtn) {

            sendAnswerBtn.disabled = false;

            sendAnswerBtn.textContent =
                "Kirim Jawaban 💌";

        }

    })


    .catch(error => {


        console.error(
            "Error:",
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


        /* ======================================
           RESET JAWABAN
        ====================================== */

        selectedAnswer = "";


        /* ======================================
           RESET MUSIK
        ====================================== */

        if (bgm) {

            bgm.pause();

            bgm.currentTime = 0;

        }


        /* ======================================
           RESET AMPlOP
        ====================================== */

        if (envelope) {

            envelope.classList.remove(
                "open"
            );

        }


        /* ======================================
           RESET METER
        ====================================== */

        if (meterFill) {

            meterFill.style.width = "0%";

        }


        if (meterValue) {

            meterValue.textContent = "0%";

        }


        /* ======================================
           RESET PESAN
        ====================================== */

        if (message) {

            message.value = "";

        }


        /* ======================================
           TAMPILKAN QUESTION LAGI
        ====================================== */

        const questionContent =
            document.getElementById(
                "questionContent"
            );


        if (questionContent) {

            questionContent.style.display =
                "block";

        }


        /* ======================================
           SEMBUNYIKAN MESSAGE BOX
        ====================================== */

        const messageBox =
            document.getElementById(
                "messageBox"
            );


        if (messageBox) {

            messageBox.style.display =
                "none";

        }


        /* ======================================
           SEMBUNYIKAN SUCCESS
        ====================================== */

        const answerSuccess =
            document.getElementById(
                "answerSuccess"
            );


        if (answerSuccess) {

            answerSuccess.style.display =
                "none";

        }


        /* ======================================
           RESET TOMBOL KIRIM
        ====================================== */

        if (sendAnswerBtn) {

            sendAnswerBtn.disabled = false;

            sendAnswerBtn.textContent =
                "Kirim Jawaban 💌";

        }


        /* ======================================
           KEMBALI KE PAGE 1
        ====================================== */

        showPage("page1");

    });

}