
/* =====================================
   A LITTLE WORLD MADE JUST FOR YOU
   JavaScript - Ate Daisy's Birthday
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // ELEMENTS
    // =================================

    const openingScreen = document.getElementById("openingScreen");
    const mainWebsite = document.getElementById("mainWebsite");
    const envelope = document.getElementById("envelope");
    const openLetter = document.getElementById("openLetter");

    const backgroundMusic = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    const flame = document.getElementById("flame");
    const blowCandle = document.getElementById("blowCandle");
    const wishMessage = document.getElementById("wishMessage");

    // =================================
    // OPEN THE BIRTHDAY ENVELOPE
    // =================================

    let websiteOpened = false;

    function openBirthdayWebsite() {

        if (websiteOpened) return;

        websiteOpened = true;

        envelope.classList.add("open");

        openLetter.disabled = true;
        openLetter.textContent = "Opening your surprise... ♡";

        // Attempt to play music after the user's click
        backgroundMusic.play()
            .then(() => {
                updateMusicButton(true);
            })
            .catch(() => {
                updateMusicButton(false);
            });

        // Transition into the birthday website
        setTimeout(() => {

            openingScreen.classList.add("fade-out");

            setTimeout(() => {

                openingScreen.classList.add("hidden");
                mainWebsite.classList.remove("hidden");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 800);

        }, 1000);
    }

    openLetter.addEventListener("click", openBirthdayWebsite);

    envelope.addEventListener("click", openBirthdayWebsite);


    // =================================
    // BACKGROUND MUSIC
    // =================================

    function updateMusicButton(isPlaying) {

        musicButton.innerHTML = isPlaying
            ? '<i class="fa-solid fa-pause"></i>'
            : '<i class="fa-solid fa-music"></i>';

        musicButton.setAttribute(
            "aria-label",
            isPlaying ? "Pause music" : "Play music"
        );
    }

    musicButton.addEventListener("click", function () {

        if (backgroundMusic.paused) {

            backgroundMusic.play()
                .then(() => {
                    updateMusicButton(true);
                })
                .catch(() => {
                    updateMusicButton(false);
                    alert("Please check your music file.");
                });

        } else {

            backgroundMusic.pause();
            updateMusicButton(false);

        }

    });

    backgroundMusic.addEventListener("pause", function () {
        updateMusicButton(false);
    });

    backgroundMusic.addEventListener("play", function () {
        updateMusicButton(true);
    });


    // =================================
    // BLOW THE BIRTHDAY CANDLE
    // =================================

    let candleBlown = false;

    blowCandle.addEventListener("click", function () {

        if (!candleBlown) {

            flame.classList.add("out");

            wishMessage.textContent =
                "Your wish has been sent to the universe! ✨♡";

            blowCandle.innerHTML =
                '<i class="fa-solid fa-heart"></i> Wish Made!';

            candleBlown = true;

        } else {

            wishMessage.textContent =
                "May all your beautiful wishes come true, Ate Daisy! ♡";

        }

    });


    // =================================
    // CONSOLE MESSAGE
    // =================================

    console.log(
        "A little world made just for Ate Daisy. Made with love! ♡"
    );

});
