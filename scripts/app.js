// Main Application - Number Sense Flashcards
// Coordinates all modules and handles user interactions

class FlashcardApp {
    constructor() {
        // App state
        this.cards = [];
        this.filteredCards = [];
        this.currentIndex = 0;
        this.isFlipped = false;
        this.isPlaying = false;
        this.mode = 'straight'; // straight, random, loop
        this.autoPlaySpeed = 0; // 0 = off, 1000 = fast, 3000 = slow
        this.timedMode = false;
        this.testMode = false;

        // Selected topics
        this.selectedCategories = new Set();
        this.selectedSubcategories = new Set();

        // Timers
        this.autoPlayTimer = null;
        this.sessionTimer = null;
        this.currentSession = null;

        // DOM Elements
        this.elements = {};

        // Initialize
        this.init();
    }

    init() {
        this.cacheElements();
        this.loadCards();
        this.populateTopics();
        this.attachEventListeners();
        this.initializeTimers();
        this.selectAllTopics();
        this.updateDisplay();
        this.loadStatsDisplay();
    }

    cacheElements() {
        this.elements = {
            // Topic sidebar
            topicsList: document.getElementById('topicsList'),
            sidebarToggle: document.getElementById('sidebarToggle'),
            sidebarContent: document.getElementById('sidebarContent'),
            selectAll: document.getElementById('selectAll'),
            currentTopic: document.getElementById('currentTopic'),

            // Flashcard
            flashcard: document.getElementById('flashcard'),
            flashcardInner: document.getElementById('flashcardInner'),
            questionContent: document.getElementById('questionContent'),
            answerContent: document.getElementById('answerContent'),
            flashcardContainer: document.getElementById('flashcardContainer'),

            // Progress
            progressFill: document.getElementById('progressFill'),
            currentCardNum: document.getElementById('currentCardNum'),
            totalCards: document.getElementById('totalCards'),

            // Navigation
            prevBtn: document.getElementById('prevBtn'),
            nextBtn: document.getElementById('nextBtn'),
            playBtn: document.getElementById('playBtn'),
            rewindBtn: document.getElementById('rewindBtn'),
            fastForwardBtn: document.getElementById('fastForwardBtn'),

            // Timer
            timedModeToggle: document.getElementById('timedMode'),
            timerDisplay: document.getElementById('timerDisplay'),
            timerValue: document.getElementById('timerValue'),

            // Score
            scoreDisplay: document.getElementById('scoreDisplay'),
            correctCount: document.getElementById('correctCount'),
            totalTime: document.getElementById('totalTime'),
            answerButtons: document.getElementById('answerButtons'),
            correctBtn: document.getElementById('correctBtn'),
            wrongBtn: document.getElementById('wrongBtn'),

            // Stats
            statsDashboard: document.getElementById('statsDashboard'),
            totalSessions: document.getElementById('totalSessions'),
            totalCardsStudied: document.getElementById('totalCardsStudied'),
            averageScore: document.getElementById('averageScore'),
            currentStreak: document.getElementById('currentStreak'),
            missedList: document.getElementById('missedList'),

            // Celebration
            celebration: document.getElementById('celebration'),
            celebrationMessage: document.getElementById('celebrationMessage'),
            celebrationBtn: document.getElementById('celebrationBtn'),

            // Footer buttons
            statsBtn: document.getElementById('statsBtn'),
            testModeBtn: document.getElementById('testModeBtn'),
            resetBtn: document.getElementById('resetBtn')
        };
    }

    loadCards() {
        this.cards = getAllCards();
        this.filteredCards = [...this.cards];
    }

    populateTopics() {
        const categories = getCategories();
        let html = '';

        categories.forEach(category => {
            html += `
                <div class="topic-category">
                    <div class="category-header">
                        <label class="checkbox-label">
                            <input type="checkbox" class="category-checkbox" data-category="${category.id}" checked>
                            <span class="checkmark"></span>
                            ${category.name}
                        </label>
                    </div>
                    <div class="subcategory-list">
            `;

            category.subcategories.forEach(sub => {
                html += `
                    <label class="checkbox-label">
                        <input type="checkbox" class="subcategory-checkbox"
                               data-category="${category.id}"
                               data-subcategory="${sub.id}" checked>
                        <span class="checkmark"></span>
                        ${sub.name}
                    </label>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        });

        this.elements.topicsList.innerHTML = html;
    }

    attachEventListeners() {
        // Sidebar toggle
        this.elements.sidebarToggle.addEventListener('click', () => {
            this.elements.sidebarToggle.classList.toggle('collapsed');
            this.elements.sidebarContent.classList.toggle('hidden');
        });

        // Select all checkbox
        this.elements.selectAll.addEventListener('change', (e) => {
            const checked = e.target.checked;
            document.querySelectorAll('.category-checkbox, .subcategory-checkbox').forEach(cb => {
                cb.checked = checked;
            });
            this.updateSelectedTopics();
            this.filterCards();
        });

        // Category checkboxes
        this.elements.topicsList.addEventListener('change', (e) => {
            if (e.target.classList.contains('category-checkbox')) {
                const category = e.target.dataset.category;
                const checked = e.target.checked;
                document.querySelectorAll(`.subcategory-checkbox[data-category="${category}"]`).forEach(cb => {
                    cb.checked = checked;
                });
            }
            this.updateSelectedTopics();
            this.filterCards();
            this.updateSelectAllState();
        });

        // Mode buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.mode = btn.dataset.mode;
                if (this.mode === 'random') {
                    this.shuffleCards();
                }
            });
        });

        // Speed buttons
        document.querySelectorAll('.speed-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.autoPlaySpeed = parseInt(btn.dataset.speed);
                if (this.autoPlayTimer) {
                    this.autoPlayTimer.setInterval(this.autoPlaySpeed);
                }
                if (this.isPlaying && this.autoPlaySpeed === 0) {
                    this.stopAutoPlay();
                }
            });
        });

        // Timed mode toggle
        this.elements.timedModeToggle.addEventListener('change', (e) => {
            this.timedMode = e.target.checked;
            this.toggleTimedMode();
        });

        // Flashcard click to flip
        this.elements.flashcard.addEventListener('click', () => {
            this.flipCard();
        });

        // Navigation buttons
        this.elements.prevBtn.addEventListener('click', () => this.prevCard());
        this.elements.nextBtn.addEventListener('click', () => this.nextCard());
        this.elements.playBtn.addEventListener('click', () => this.togglePlay());
        this.elements.rewindBtn.addEventListener('click', () => this.goToStart());
        this.elements.fastForwardBtn.addEventListener('click', () => this.goToEnd());

        // Answer buttons (timed mode)
        this.elements.correctBtn.addEventListener('click', () => this.recordAnswer(true));
        this.elements.wrongBtn.addEventListener('click', () => this.recordAnswer(false));

        // Footer buttons
        this.elements.statsBtn.addEventListener('click', () => this.toggleStats());
        this.elements.testModeBtn.addEventListener('click', () => this.toggleTestMode());
        this.elements.resetBtn.addEventListener('click', () => this.resetSession());

        // Celebration button
        this.elements.celebrationBtn.addEventListener('click', () => this.hideCelebration());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') return;

            switch(e.key) {
                case ' ':
                case 'Enter':
                    e.preventDefault();
                    this.flipCard();
                    break;
                case 'ArrowLeft':
                    this.prevCard();
                    break;
                case 'ArrowRight':
                    this.nextCard();
                    break;
                case 'ArrowUp':
                    if (this.timedMode) this.recordAnswer(true);
                    break;
                case 'ArrowDown':
                    if (this.timedMode) this.recordAnswer(false);
                    break;
                case 'p':
                    this.togglePlay();
                    break;
            }
        });
    }

    initializeTimers() {
        this.sessionTimer = new SessionTimer({
            onTick: (formatted) => {
                this.elements.totalTime.textContent = formatted;
            }
        });

        this.autoPlayTimer = new AutoPlayTimer({
            interval: this.autoPlaySpeed || 3000,
            onAdvance: () => {
                if (this.isFlipped) {
                    this.nextCard();
                } else {
                    this.flipCard();
                }
            }
        });
    }

    selectAllTopics() {
        const categories = getCategories();
        categories.forEach(cat => {
            this.selectedCategories.add(cat.id);
            cat.subcategories.forEach(sub => {
                this.selectedSubcategories.add(sub.id);
            });
        });
    }

    updateSelectedTopics() {
        this.selectedCategories.clear();
        this.selectedSubcategories.clear();

        document.querySelectorAll('.subcategory-checkbox:checked').forEach(cb => {
            this.selectedCategories.add(cb.dataset.category);
            this.selectedSubcategories.add(cb.dataset.subcategory);
        });
    }

    updateSelectAllState() {
        const allCheckboxes = document.querySelectorAll('.subcategory-checkbox');
        const checkedCheckboxes = document.querySelectorAll('.subcategory-checkbox:checked');
        this.elements.selectAll.checked = allCheckboxes.length === checkedCheckboxes.length;
    }

    filterCards() {
        if (this.selectedSubcategories.size === 0) {
            this.filteredCards = [];
        } else {
            this.filteredCards = this.cards.filter(card =>
                this.selectedSubcategories.has(card.subcategory)
            );
        }

        if (this.mode === 'random') {
            this.shuffleCards();
        }

        this.currentIndex = 0;
        this.updateDisplay();
        this.updateTopicDisplay();
    }

    shuffleCards() {
        this.filteredCards = shuffleArray(this.filteredCards);
        this.currentIndex = 0;
        this.updateDisplay();
    }

    updateTopicDisplay() {
        if (this.selectedSubcategories.size === 0) {
            this.elements.currentTopic.textContent = 'No topics selected';
        } else if (this.selectedSubcategories.size === this.cards.length) {
            this.elements.currentTopic.textContent = 'All Topics Selected';
        } else {
            const count = this.selectedSubcategories.size;
            this.elements.currentTopic.textContent = `${count} topic${count > 1 ? 's' : ''} selected`;
        }
    }

    updateDisplay() {
        if (this.filteredCards.length === 0) {
            this.elements.questionContent.textContent = 'Select topics to begin';
            this.elements.answerContent.textContent = '-';
            this.elements.currentCardNum.textContent = '0';
            this.elements.totalCards.textContent = '0';
            this.elements.progressFill.style.width = '0%';
            return;
        }

        const card = this.filteredCards[this.currentIndex];

        // Update card content
        this.elements.questionContent.textContent = card.question;
        this.elements.answerContent.textContent = card.answer;

        // Adjust text size for long content
        this.adjustTextSize(this.elements.questionContent, card.question);
        this.adjustTextSize(this.elements.answerContent, card.answer);

        // Add word problem class if needed
        if (card.isWordProblem) {
            this.elements.questionContent.classList.add('word-problem');
        } else {
            this.elements.questionContent.classList.remove('word-problem');
        }

        // Update progress
        this.elements.currentCardNum.textContent = this.currentIndex + 1;
        this.elements.totalCards.textContent = this.filteredCards.length;

        const progress = ((this.currentIndex + 1) / this.filteredCards.length) * 100;
        this.elements.progressFill.style.width = `${progress}%`;

        // Reset flip state
        if (this.isFlipped) {
            this.elements.flashcard.classList.remove('flipped');
            this.isFlipped = false;
        }

        // Start card timer if in timed mode
        if (this.timedMode && this.sessionTimer) {
            this.sessionTimer.startCardTimer();
        }
    }

    adjustTextSize(element, text) {
        element.classList.remove('small-text', 'medium-text');
        if (text.length > 50) {
            element.classList.add('small-text');
        } else if (text.length > 30) {
            element.classList.add('medium-text');
        }
    }

    flipCard() {
        if (this.filteredCards.length === 0) return;

        this.isFlipped = !this.isFlipped;
        this.elements.flashcard.classList.toggle('flipped');

        // If in timed mode and flipping to answer, show answer buttons
        if (this.timedMode && this.isFlipped) {
            this.elements.answerButtons.classList.remove('hidden');
        }
    }

    nextCard() {
        if (this.filteredCards.length === 0) return;

        // Hide answer buttons
        this.elements.answerButtons.classList.add('hidden');

        if (this.currentIndex < this.filteredCards.length - 1) {
            this.currentIndex++;
            this.updateDisplay();
        } else if (this.mode === 'loop') {
            this.currentIndex = 0;
            this.updateDisplay();
        } else {
            // End of deck
            this.showCelebration();
        }
    }

    prevCard() {
        if (this.filteredCards.length === 0) return;

        // Hide answer buttons
        this.elements.answerButtons.classList.add('hidden');

        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateDisplay();
        } else if (this.mode === 'loop') {
            this.currentIndex = this.filteredCards.length - 1;
            this.updateDisplay();
        }
    }

    goToStart() {
        this.currentIndex = 0;
        this.updateDisplay();
    }

    goToEnd() {
        this.currentIndex = this.filteredCards.length - 1;
        this.updateDisplay();
    }

    togglePlay() {
        if (this.filteredCards.length === 0) return;

        this.isPlaying = !this.isPlaying;

        if (this.isPlaying) {
            this.elements.playBtn.textContent = '⏸';
            this.elements.playBtn.classList.add('playing');

            // Start session
            if (!this.currentSession) {
                this.currentSession = statsManager.startSession();
                this.sessionTimer.start();
            }

            // Start auto-play if speed is set
            if (this.autoPlaySpeed > 0) {
                this.autoPlayTimer.setInterval(this.autoPlaySpeed);
                this.autoPlayTimer.start();
            }
        } else {
            this.elements.playBtn.textContent = '▶';
            this.elements.playBtn.classList.remove('playing');
            this.autoPlayTimer.stop();
        }
    }

    stopAutoPlay() {
        this.isPlaying = false;
        this.elements.playBtn.textContent = '▶';
        this.elements.playBtn.classList.remove('playing');
        this.autoPlayTimer.stop();
    }

    toggleTimedMode() {
        if (this.timedMode) {
            this.elements.timerDisplay.classList.remove('hidden');
            this.elements.scoreDisplay.classList.remove('hidden');

            // Reset counters
            this.elements.correctCount.textContent = '0';
            this.elements.timerValue.textContent = '0:00';

            // Start fresh session
            if (this.currentSession) {
                statsManager.endSession(this.currentSession);
            }
            this.currentSession = statsManager.startSession();
            this.sessionTimer.reset();
            this.sessionTimer.start();
        } else {
            this.elements.timerDisplay.classList.add('hidden');
            this.elements.scoreDisplay.classList.add('hidden');
            this.elements.answerButtons.classList.add('hidden');

            // End session
            if (this.currentSession) {
                statsManager.endSession(this.currentSession);
                this.currentSession = null;
            }
            this.sessionTimer.stop();
        }
    }

    recordAnswer(correct) {
        if (!this.timedMode || this.filteredCards.length === 0) return;

        const card = this.filteredCards[this.currentIndex];

        // Record the answer
        if (this.currentSession) {
            this.currentSession.cardsStudied++;
            if (correct) this.currentSession.correct++;
            this.currentSession.categories.add(card.category);
            this.currentSession.cardResults.push({
                cardId: card.id,
                category: card.category,
                correct: correct
            });
        }

        // Update display
        this.elements.correctCount.textContent = this.currentSession ? this.currentSession.correct : 0;

        // Visual feedback
        this.elements.flashcard.classList.add(correct ? 'bounce' : 'shake');
        setTimeout(() => {
            this.elements.flashcard.classList.remove('bounce', 'shake');
        }, 500);

        // Record to stats
        statsManager.recordCardResult(card.id, card.category, correct);

        // Stop card timer
        this.sessionTimer.stopCardTimer();

        // Move to next card
        this.elements.answerButtons.classList.add('hidden');
        setTimeout(() => this.nextCard(), 300);
    }

    showCelebration() {
        this.stopAutoPlay();

        let message = 'You completed the set!';
        if (this.currentSession && this.currentSession.cardsStudied > 0) {
            const score = Math.round((this.currentSession.correct / this.currentSession.cardsStudied) * 100);
            message = `Score: ${this.currentSession.correct}/${this.currentSession.cardsStudied} (${score}%)`;
        }

        this.elements.celebrationMessage.textContent = message;
        this.elements.celebration.classList.remove('hidden');

        // End session
        if (this.currentSession) {
            statsManager.endSession(this.currentSession);
            this.currentSession = null;
            this.loadStatsDisplay();
        }
    }

    hideCelebration() {
        this.elements.celebration.classList.add('hidden');

        // Reset for another round
        if (this.mode === 'random') {
            this.shuffleCards();
        } else {
            this.currentIndex = 0;
            this.updateDisplay();
        }
    }

    toggleStats() {
        this.elements.statsDashboard.classList.toggle('hidden');
        this.loadStatsDisplay();
    }

    loadStatsDisplay() {
        const summary = statsManager.getSummary();

        this.elements.totalSessions.textContent = summary.totalSessions;
        this.elements.totalCardsStudied.textContent = summary.totalCardsStudied;
        this.elements.averageScore.textContent = summary.averageScore + '%';
        this.elements.currentStreak.textContent = summary.currentStreak;

        // Load missed problems
        const missedIds = statsManager.getMissedCards();
        const missedCards = this.cards.filter(c => missedIds.includes(c.id));

        if (missedCards.length > 0) {
            this.elements.missedList.innerHTML = missedCards.slice(0, 10).map(card =>
                `<li>${card.question} → ${card.answer}</li>`
            ).join('');
        } else {
            this.elements.missedList.innerHTML = '<li>No missed problems - great job!</li>';
        }
    }

    toggleTestMode() {
        this.testMode = !this.testMode;

        if (this.testMode) {
            // Start test mode
            this.elements.testModeBtn.textContent = '📝 Exit Test';
            this.elements.flashcard.classList.add('test-mode');

            // Select all topics and shuffle
            this.selectAllTopics();
            document.querySelectorAll('.category-checkbox, .subcategory-checkbox').forEach(cb => {
                cb.checked = true;
            });
            this.filterCards();
            this.shuffleCards();

            // Limit to 80 questions
            if (this.filteredCards.length > 80) {
                this.filteredCards = this.filteredCards.slice(0, 80);
            }

            // Enable timed mode
            this.elements.timedModeToggle.checked = true;
            this.timedMode = true;
            this.toggleTimedMode();

            alert('Test Mode: Answer 80 questions as quickly and accurately as you can!');
        } else {
            // Exit test mode
            this.elements.testModeBtn.textContent = '📝 Test Mode';
            this.elements.flashcard.classList.remove('test-mode');
        }
    }

    resetSession() {
        if (confirm('Reset current session?')) {
            // Stop everything
            this.stopAutoPlay();
            this.sessionTimer.stop();

            // End any current session
            if (this.currentSession) {
                statsManager.endSession(this.currentSession);
                this.currentSession = null;
            }

            // Reset display
            this.currentIndex = 0;
            this.elements.correctCount.textContent = '0';
            this.elements.timerValue.textContent = '0:00';

            if (this.mode === 'random') {
                this.shuffleCards();
            } else {
                this.updateDisplay();
            }
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FlashcardApp();
});
