// Initialize AOS animations
AOS.init({
    duration: 1000,
    once: false,
    mirror: true
});

// Cursor flower trail effect (desktop only)
if (window.innerWidth > 768) {
    const flowerEmojis = ['🌸', '🌺', '🌷', '🌹'];
    let lastFlowerTime = 0;
    const flowerInterval = 150; // Milliseconds between flowers

    document.addEventListener('mousemove', function(e) {
        const currentTime = Date.now();

        if (currentTime - lastFlowerTime > flowerInterval) {
            const flower = document.createElement('div');
            flower.className = 'cursor-flower';
            flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            flower.style.left = e.pageX + 'px';
            flower.style.top = e.pageY + 'px';

            document.body.appendChild(flower);

            // Remove flower after animation completes
            setTimeout(() => {
                flower.remove();
            }, 2000);

            lastFlowerTime = currentTime;
        }
    });
}

function start() {
    return {
        isYes: false,
        showAppreciation: true,
        appreciationScrolledEnd: false,
        redirectCountdown: null,
        redirectLabel: '',
        btnLabel: "YES! 🎉",
        noLabel: "NO 🙂",
        gif: "./assets/pikachu-cute.gif",
        noCount: 0,

        checkAppreciationScroll(event) {
            const el = event.target;
            const reachedEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
            if (reachedEnd) {
                this.appreciationScrolledEnd = true;
            }
        },

        continueToInvitation() {
            this.showAppreciation = false;
            setTimeout(() => {
                AOS.refresh();
            }, 100);
        },

        startRedirectCountdown(url, label, seconds = 10) {
            this.redirectLabel = label;
            this.redirectCountdown = seconds;

            const interval = setInterval(() => {
                this.redirectCountdown--;
                if (this.redirectCountdown <= 0) {
                    clearInterval(interval);
                    window.location.href = url;
                }
            }, 1000);
        },

        yesFunction() {
            this.isYes = true;

            // Trigger confetti
            if (typeof JSConfetti !== 'undefined') {
                const jsConfetti = new JSConfetti();
                jsConfetti.addConfetti({
                    emojis: ['🎉', '🎊', '🥳', '🎈', '🎁', '✨'],
                    emojiSize: 50,
                    confettiNumber: 100,
                });

                // Additional confetti burst after 1 second
                setTimeout(() => {
                    jsConfetti.addConfetti({
                        confettiColors: [
                            '#ff6b9d', '#c86dd7', '#f093fb', '#f5576c',
                            '#ffd93d', '#6bcf7f'
                        ],
                        confettiNumber: 150,
                    });
                }, 1000);

                // Balloon rain after 2 seconds
                setTimeout(() => {
                    jsConfetti.addConfetti({
                        emojis: ['🎈', '🎉', '🎊', '💐', '🥳', '🌟'],
                        emojiSize: 60,
                        confettiNumber: 80,
                    });
                }, 2000);

                // Final celebration burst after 3.5 seconds
                setTimeout(() => {
                    jsConfetti.addConfetti({
                        emojis: ['🎉', '💖', '🎊', '🌟', '🥳', '🎈'],
                        emojiSize: 45,
                        confettiNumber: 120,
                    });
                }, 3500);
            }

            // Show sweet alert
            Swal.fire({
                title: '🎉 Yay, Thank You! 🎉',
                html: `
                    <div style="padding: 20px;">
                        <p style="font-size: 1.3rem; font-weight: 600; margin-bottom: 15px;">
                            Thank you so much, Maam Rona! 🥰
                        </p>
                        <p style="font-size: 1.1rem; margin-bottom: 10px;">
                            We can't wait to celebrate with you on December 8, 2026! 🎈
                        </p>
                        <p style="font-size: 1rem; color: #666; margin-top: 15px;">
                            See the party details (date, time, and location) below on this page. ✨
                        </p>
                        <div style="margin-top: 20px; padding: 15px; background: #fff0f5; border-radius: 10px;">
                            <p style="font-size: 0.95rem; color: #e91e63; font-weight: 500;">
                                💝 Feel free to message us if you have any questions! 💝
                            </p>
                        </div>
                    </div>
                `,
                icon: 'success',
                confirmButtonText: '💬 Message on Facebook',
                confirmButtonColor: '#f5576c',
                showCancelButton: true,
                cancelButtonText: '📮 Send an NGL message',
                cancelButtonColor: '#6bcf7f',
                background: '#fff',
                customClass: {
                    popup: 'swal-wide',
                    confirmButton: 'swal-button-confirm',
                    cancelButton: 'swal-button-cancel'
                },
                backdrop: `
                    rgba(102, 126, 234, 0.4)
                    left top
                    no-repeat
                `,
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then((result) => {
                if (result.isConfirmed) {
                    this.startRedirectCountdown("https://www.facebook.com/jose.evascoii.7", "Facebook", 10);
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    this.startRedirectCountdown("https://www.ngl.link/jose26459", "NGL", 10);
                }
            });

            // Re-initialize AOS for celebration animations
            setTimeout(() => {
                AOS.refresh();
            }, 100);
        },

        handleNoHover(event) {
            const noBtn = event.target;

            // Check if device is mobile/tablet
            const isMobile = window.innerWidth <= 768;

            // Get safe boundaries (accounting for button size and padding)
            const padding = isMobile ? 10 : 50;
            const maxX = window.innerWidth - noBtn.offsetWidth - padding;
            const maxY = window.innerHeight - noBtn.offsetHeight - padding;

            // Generate random position
            let randomX = Math.random() * maxX;
            let randomY = Math.random() * maxY;

            // Make sure the new position is far enough from the cursor/touch point
            const minDistance = isMobile ? 100 : 150;
            const mouseX = event.clientX || event.touches?.[0]?.clientX || 0;
            const mouseY = event.clientY || event.touches?.[0]?.clientY || 0;

            // Calculate distance and adjust if too close
            const distance = Math.sqrt(Math.pow(randomX - mouseX, 2) + Math.pow(randomY - mouseY, 2));
            if (distance < minDistance) {
                randomX = mouseX + (Math.random() > 0.5 ? minDistance : -minDistance);
                randomY = mouseY + (Math.random() > 0.5 ? minDistance : -minDistance);
            }

            // Keep button within safe viewport boundaries
            randomX = Math.max(padding, Math.min(randomX, maxX));
            randomY = Math.max(padding, Math.min(randomY, maxY));

            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
            noBtn.style.transition = 'all 0.3s ease';
            noBtn.style.zIndex = '1000';
        },

        noFunction(event) {
            this.noCount++;

            // Keep the button dodging on every click (including past the last message)
            // so it stays part of the game and never sits frozen on top of other content.
            this.handleNoHover(event);

            // Only escalate the resize/shake/sad-gif for the first couple of clicks - after that, no more pestering
            const isPlayfulStage = this.noCount <= 2;

            // Light, non-guilt-tripping labels that settle into a genuine "no pressure" message
            const noMessages = [
                "Sigurado na po ba, Maam? 😊",
                "Ay, okay lang po! 💐",
                "Siguradong-sigurado na po ba kayo? 🥹",
                "Hehe, okay lang talaga po, promise! 😄",
                "Sana makasama ka po, pero okay lang din po talaga 🌸",
                "Last try na lang po namin, hehe 😆",
                "No pressure talaga po, Maam! Whenever you're free 😊"
            ];
            this.noLabel = this.noCount <= noMessages.length
                ? noMessages[this.noCount - 1]
                : noMessages[noMessages.length - 1];

            // Playfully resize the buttons for the first couple of clicks only
            const yesBtn = document.querySelector('.btn-yes');
            const noBtn = document.querySelector('.btn-no');

            if (yesBtn && noBtn && isPlayfulStage) {
                const isMobile = window.innerWidth <= 768;
                const baseFontSize = isMobile ? 19 : 24;

                const currentYesSize = parseFloat(window.getComputedStyle(yesBtn).fontSize) || baseFontSize;
                const currentNoSize = parseFloat(window.getComputedStyle(noBtn).fontSize) || baseFontSize;

                yesBtn.style.fontSize = (currentYesSize + (isMobile ? 1.5 : 2)) + 'px';
                if (!isMobile) {
                    yesBtn.style.padding = (15 + this.noCount * 2) + 'px ' + (40 + this.noCount * 5) + 'px';
                }

                noBtn.style.fontSize = Math.max(10, currentNoSize - 1) + 'px';
                if (!isMobile) {
                    noBtn.style.padding = Math.max(8, 15 - this.noCount) + 'px ' + Math.max(20, 40 - this.noCount * 2) + 'px';
                } else {
                    noBtn.style.padding = Math.max(10, 15 - this.noCount * 0.5) + 'px ' + Math.max(25, 35 - this.noCount) + 'px';
                }
            }

            // A mildly amused GIF for the first couple of clicks, then settle back to neutral
            if (this.noCount === 1) {
                this.gif = "./assets/sad1.gif";
            } else if (this.noCount === 2) {
                this.gif = "./assets/sad2.gif";
            } else {
                this.gif = "./assets/pikachu-cute.gif";
            }

            // Shake animation only during the playful stage
            if (isPlayfulStage) {
                const container = document.querySelector('.container');
                if (container) {
                    container.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        container.style.animation = '';
                    }, 500);
                }
            }
        }
    }
}