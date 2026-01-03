        // DOM Elements
        const recipientNameInput = document.getElementById('recipient-name');
        const senderNameInput = document.getElementById('sender-name');
        const messageInput = document.getElementById('message');
        const generateBtn = document.getElementById('generate-btn');
        const shareBtn = document.getElementById('share-btn');
        const colorOptions = document.querySelectorAll('.color-option');
        const themeOptions = document.querySelectorAll('.theme-option');
        
        // Card display elements
        const recipientNameDisplay = document.getElementById('recipient-name-display');
        const senderNameDisplay = document.getElementById('sender-name-display');
        const messageDisplay = document.getElementById('message-display');
        const birthdayCard = document.getElementById('birthday-card');
        const cardTitle = document.getElementById('card-title');
        
        // Current selected color and theme
        let selectedColor = '#ff6b8b';
        let selectedTheme = 'default';
        
        // Initialize the app
        function initApp() {
            // Set up event listeners
            generateBtn.addEventListener('click', updateCard);
            shareBtn.addEventListener('click', shareCard);
            
            // Color selection
            colorOptions.forEach(option => {
                option.addEventListener('click', () => {
                    // Remove active class from all color options
                    colorOptions.forEach(opt => opt.classList.remove('active'));
                    // Add active class to clicked option
                    option.classList.add('active');
                    // Update selected color
                    selectedColor = option.getAttribute('data-color');
                    updateCardColors();
                });
            });
            
            // Theme selection
            themeOptions.forEach(option => {
                option.addEventListener('click', () => {
                    // Remove active class from all theme options
                    themeOptions.forEach(opt => opt.classList.remove('active'));
                    // Add active class to clicked option
                    option.classList.add('active');
                    // Update selected theme
                    selectedTheme = option.getAttribute('data-theme');
                    updateCardTheme();
                });
            });
            
            // Set up share buttons
            document.querySelector('.share-fb').addEventListener('click', () => shareOnPlatform('facebook'));
            document.querySelector('.share-twitter').addEventListener('click', () => shareOnPlatform('twitter'));
            document.querySelector('.share-whatsapp').addEventListener('click', () => shareOnPlatform('whatsapp'));
            
            // Add confetti effect
            createConfetti();
            
            // Initialize card with default values
            updateCard();
        }
        
        // Update the birthday card with user input
        function updateCard() {
            // Update names and message
            recipientNameDisplay.textContent = recipientNameInput.value || 'Friend';
            senderNameDisplay.textContent = senderNameInput.value || 'Your Friend';
            messageDisplay.textContent = messageInput.value || 'Wishing you a wonderful birthday!';
            
            // Update colors and theme
            updateCardColors();
            updateCardTheme();
            
            // Add animation effect
            birthdayCard.style.transform = 'scale(1.05)';
            setTimeout(() => {
                birthdayCard.style.transform = 'scale(1)';
            }, 300);
            
            // Trigger confetti effect
            triggerConfetti();
        }
        
        // Update card colors based on selected color
        function updateCardColors() {
            // Update card title color
            cardTitle.style.color = selectedColor;
            
            // Update decorations color
            document.querySelector('.decoration-1').style.color = selectedColor;
            
            // Update gradient elements
            const root = document.documentElement;
            root.style.setProperty('--primary', selectedColor);
            
            // Generate complementary color
            const complementaryColor = generateComplementaryColor(selectedColor);
            document.querySelector('.decoration-2').style.color = complementaryColor;
            root.style.setProperty('--secondary', complementaryColor);
        }
        
        // Generate complementary color
        function generateComplementaryColor(hexColor) {
            // Convert hex to RGB
            const r = parseInt(hexColor.slice(1, 3), 16);
            const g = parseInt(hexColor.slice(3, 5), 16);
            const b = parseInt(hexColor.slice(5, 7), 16);
            
            // Calculate complementary color
            const compR = (255 - r).toString(16).padStart(2, '0');
            const compG = (255 - g).toString(16).padStart(2, '0');
            const compB = (255 - b).toString(16).padStart(2, '0');
            
            return `#${compR}${compG}${compB}`;
        }
        
        // Update card theme
        function updateCardTheme() {
            // Reset card classes
            birthdayCard.className = 'birthday-card';
            
            // Add theme-specific class
            birthdayCard.classList.add(`theme-${selectedTheme}`);
            
            // Update decorations based on theme
            const decorations = document.querySelectorAll('.decoration i');
            
            switch(selectedTheme) {
                case 'elegant':
                    decorations[0].className = 'fas fa-crown';
                    decorations[1].className = 'fas fa-crown';
                    decorations[2].className = 'fas fa-gem';
                    decorations[3].className = 'fas fa-gem';
                    break;
                case 'fun':
                    decorations[0].className = 'fas fa-laugh-beam';
                    decorations[1].className = 'fas fa-laugh-beam';
                    decorations[2].className = 'fas fa-balloon';
                    decorations[3].className = 'fas fa-balloon';
                    break;
                case 'modern':
                    decorations[0].className = 'fas fa-star';
                    decorations[1].className = 'fas fa-star';
                    decorations[2].className = 'fas fa-circle';
                    decorations[3].className = 'fas fa-circle';
                    break;
                default:
                    decorations[0].className = 'fas fa-gift';
                    decorations[1].className = 'fas fa-gift';
                    decorations[2].className = 'fas fa-star';
                    decorations[3].className = 'fas fa-heart';
            }
            
            // Update card background based on theme
            switch(selectedTheme) {
                case 'elegant':
                    birthdayCard.style.background = 'rgba(255, 255, 255, 0.9)';
                    break;
                case 'fun':
                    birthdayCard.style.background = 'rgba(255, 253, 245, 0.9)';
                    break;
                case 'modern':
                    birthdayCard.style.background = 'rgba(250, 250, 250, 0.9)';
                    break;
                default:
                    birthdayCard.style.background = 'rgba(255, 255, 255, 0.85)';
            }
        }
        
        // Share the birthday card
        function shareCard() {
            // In a real app, you would generate an image of the card and share it
            // For this demo, we'll create a shareable text message
            const shareText = `Check out this birthday card I made for ${recipientNameInput.value || 'someone'}! ${window.location.href}`;
            
            // Check if Web Share API is available
            if (navigator.share) {
                navigator.share({
                    title: 'Birthday Wishes Card',
                    text: `I created a birthday card for ${recipientNameInput.value || 'someone'}!`,
                    url: window.location.href,
                })
                .then(() => console.log('Successful share'))
                .catch((error) => console.log('Error sharing:', error));
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(shareText).then(() => {
                    alert('Birthday card message copied to clipboard! Share it with your friends.');
                });
            }
        }
        
        // Share on specific platform
        function shareOnPlatform(platform) {
            const shareUrl = encodeURIComponent(window.location.href);
            const shareText = encodeURIComponent(`I created a birthday card for ${recipientNameInput.value || 'someone'}!`);
            
            let url = '';
            
            switch(platform) {
                case 'facebook':
                    url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
                    break;
                case 'twitter':
                    url = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;
                    break;
                case 'whatsapp':
                    url = `https://wa.me/?text=${shareText}%20${shareUrl}`;
                    break;
            }
            
            window.open(url, '_blank', 'width=600,height=400');
        }
        
        // Create confetti elements
        function createConfetti() {
            const confettiContainer = document.createElement('div');
            confettiContainer.id = 'confetti-container';
            confettiContainer.style.position = 'fixed';
            confettiContainer.style.top = '0';
            confettiContainer.style.left = '0';
            confettiContainer.style.width = '100%';
            confettiContainer.style.height = '100%';
            confettiContainer.style.pointerEvents = 'none';
            confettiContainer.style.zIndex = '9999';
            document.body.appendChild(confettiContainer);
        }
        
        // Trigger confetti effect
        function triggerConfetti() {
            const confettiContainer = document.getElementById('confetti-container');
            const colors = [selectedColor, '#4ecdc4', '#ffb347', '#7bed9f', '#70a1ff', '#a368fc'];
            
            // Clear existing confetti
            confettiContainer.innerHTML = '';
            
            // Create new confetti
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = `${Math.random() * 100}%`;
                confetti.style.top = `${Math.random() * -20}%`;
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = `${Math.random() * 10 + 5}px`;
                confetti.style.height = `${Math.random() * 10 + 5}px`;
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.opacity = Math.random() * 0.7 + 0.3;
                
                confettiContainer.appendChild(confetti);
                
                // Animate confetti
                const animation = confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
                ], {
                    duration: Math.random() * 3000 + 2000,
                    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
                });
                
                // Remove confetti after animation
                animation.onfinish = () => {
                    confetti.remove();
                };
            }
        }
        
        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', initApp);