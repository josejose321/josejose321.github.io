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
        btnLabel: "YES! 💖",
        noLabel: "NO! 💔",
        gif: "./assets/cute.gif",
        noCount: 0,

        yesFunction() {
            this.isYes = true;

            // Trigger confetti
            if (typeof JSConfetti !== 'undefined') {
                const jsConfetti = new JSConfetti();
                jsConfetti.addConfetti({
                    emojis: ['💖', '💕', '💗', '💓', '💝', '❤️', '🌹'],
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

                // Flower rain after 2 seconds
                setTimeout(() => {
                    jsConfetti.addConfetti({
                        emojis: ['🌹', '🌸', '🌺', '🌷', '💐', '🌻'],
                        emojiSize: 60,
                        confettiNumber: 80,
                    });
                }, 2000);

                // Final celebration burst after 3.5 seconds
                setTimeout(() => {
                    jsConfetti.addConfetti({
                        emojis: ['💖', '🌹', '💕', '🌸', '💗', '🌺'],
                        emojiSize: 45,
                        confettiNumber: 120,
                    });
                }, 3500);
            }

            // Show sweet alert
            Swal.fire({
                title: '💖 Best Decision Ever! 💖',
                html: `
                    <div style="padding: 20px;">
                        <p style="font-size: 1.3rem; font-weight: 600; margin-bottom: 15px;">
                            You just made me the happiest person! 🥰
                        </p>
                        <p style="font-size: 1.1rem; margin-bottom: 10px;">
                            I promise to make February 14th unforgettable for us! 🌹
                        </p>
                        <p style="font-size: 1rem; color: #666; margin-top: 15px;">
                            I can't wait to spend this special day with you, bebe! ✨
                        </p>
                        <div style="margin-top: 20px; padding: 15px; background: #fff0f5; border-radius: 10px;">
                            <p style="font-size: 0.95rem; color: #e91e63; font-weight: 500;">
                                💝 Let me know the details! 💝
                            </p>
                        </div>
                    </div>
                `,
                icon: 'success',
                confirmButtonText: '💬 Message me on Facebook',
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
                    window.location.href = "https://www.facebook.com/jose.evascoii.7";
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    window.location.href = "https://www.ngl.link/jose26459";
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
            this.handleNoHover(event);
            this.noCount++;

            // Change button label to make it harder to say no
            const noMessages = [
                "SURE KA NA PO? 🥺",
                "DI MO ME LAB? 💭",
                "PLEASE? NAIIYAK NA ME 🙏",
                "ALONE AKO NETO SA FEB 14 🥺",
                "Ma sanaol na lang ako kani sa feb 14! 💔",
                "BAKA MAGBAGO PA ISIP MO? ✨",
                "ARAY KO PAKAK! 😢",
                "PLEASE PO! ⏰",
                "REALLY BA? 😭",
                "NAKAKAIYAK! 💔💔",
                "MAG YES KA NA LANG! 😤"
            ];

            if (this.noCount <= noMessages.length) {
                this.noLabel = noMessages[this.noCount - 1];
            } else {
                this.noLabel = "MAG YES NA NGANI! 💖";
            }

            // Make YES button bigger and NO button smaller (responsive)
            const yesBtn = document.querySelector('.btn-yes');
            const noBtn = document.querySelector('.btn-no');

            if (yesBtn && noBtn) {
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

            // Change GIF to sadder ones as user keeps clicking no
            const sadGifs = [
                "./assets/sad1.gif",
                "./assets/sad2.gif",
                "./assets/sad3.gif",
                "./assets/sad4.gif",
                "./assets/sad5.gif",
                "./assets/sad6.gif",
                "./assets/sad7.gif",
            ];

            if (this.noCount <= sadGifs.length) {
                this.gif = sadGifs[this.noCount - 1];
            }

            // Shake animation
            const container = document.querySelector('.container');
            if (container) {
                container.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    container.style.animation = '';
                }, 500);
            }

            // Refresh AOS animations when reasons section appears
            if (this.noCount === 3) {
                setTimeout(() => {
                    AOS.refresh();
                }, 100);
            }
        }
    }
}