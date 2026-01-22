// Timer Module - Handles all timer-related functionality

class Timer {
    constructor(options = {}) {
        this.duration = options.duration || 0; // Duration in seconds (0 = count up)
        this.onTick = options.onTick || (() => {});
        this.onComplete = options.onComplete || (() => {});
        this.onWarning = options.onWarning || (() => {});
        this.warningThreshold = options.warningThreshold || 5; // Warning at 5 seconds

        this.elapsed = 0;
        this.remaining = this.duration;
        this.isRunning = false;
        this.intervalId = null;
        this.startTime = null;
        this.pausedTime = 0;
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.startTime = Date.now() - (this.pausedTime * 1000);

        this.intervalId = setInterval(() => {
            this.tick();
        }, 100); // Update every 100ms for smooth display
    }

    tick() {
        const now = Date.now();
        this.elapsed = Math.floor((now - this.startTime) / 1000);

        if (this.duration > 0) {
            // Countdown mode
            this.remaining = Math.max(0, this.duration - this.elapsed);

            if (this.remaining <= this.warningThreshold && this.remaining > 0) {
                this.onWarning(this.remaining);
            }

            if (this.remaining <= 0) {
                this.stop();
                this.onComplete();
                return;
            }

            this.onTick(this.formatTime(this.remaining), this.remaining);
        } else {
            // Count up mode
            this.onTick(this.formatTime(this.elapsed), this.elapsed);
        }
    }

    pause() {
        if (!this.isRunning) return;

        this.isRunning = false;
        this.pausedTime = this.elapsed;
        clearInterval(this.intervalId);
        this.intervalId = null;
    }

    stop() {
        this.isRunning = false;
        clearInterval(this.intervalId);
        this.intervalId = null;
    }

    reset() {
        this.stop();
        this.elapsed = 0;
        this.remaining = this.duration;
        this.pausedTime = 0;
        this.startTime = null;
        this.onTick(this.formatTime(this.duration > 0 ? this.duration : 0), this.duration);
    }

    setDuration(seconds) {
        this.duration = seconds;
        this.remaining = seconds;
        this.reset();
    }

    getElapsed() {
        return this.elapsed;
    }

    getRemaining() {
        return this.remaining;
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// Session Timer - Tracks total practice time
class SessionTimer extends Timer {
    constructor(options = {}) {
        super(options);
        this.cardTimes = [];
        this.currentCardStartTime = null;
    }

    startCardTimer() {
        this.currentCardStartTime = Date.now();
    }

    stopCardTimer() {
        if (this.currentCardStartTime) {
            const elapsed = (Date.now() - this.currentCardStartTime) / 1000;
            this.cardTimes.push(elapsed);
            this.currentCardStartTime = null;
            return elapsed;
        }
        return 0;
    }

    getAverageCardTime() {
        if (this.cardTimes.length === 0) return 0;
        const total = this.cardTimes.reduce((a, b) => a + b, 0);
        return (total / this.cardTimes.length).toFixed(1);
    }

    getTotalCardTime() {
        return this.cardTimes.reduce((a, b) => a + b, 0).toFixed(1);
    }

    getCardTimes() {
        return [...this.cardTimes];
    }

    resetCardTimes() {
        this.cardTimes = [];
        this.currentCardStartTime = null;
    }
}

// Auto-play Timer - For automatic card progression
class AutoPlayTimer {
    constructor(options = {}) {
        this.interval = options.interval || 3000; // Default 3 seconds
        this.onAdvance = options.onAdvance || (() => {});
        this.isRunning = false;
        this.timeoutId = null;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.scheduleNext();
    }

    scheduleNext() {
        if (!this.isRunning) return;
        this.timeoutId = setTimeout(() => {
            this.onAdvance();
            this.scheduleNext();
        }, this.interval);
    }

    stop() {
        this.isRunning = false;
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }

    setInterval(ms) {
        this.interval = ms;
        if (this.isRunning) {
            this.stop();
            this.start();
        }
    }

    getInterval() {
        return this.interval;
    }
}

// Test Mode Timer - 80 questions with time limit
class TestModeTimer extends Timer {
    constructor(options = {}) {
        super({
            duration: options.duration || 600, // Default 10 minutes (600 seconds)
            ...options
        });
        this.totalQuestions = options.totalQuestions || 80;
        this.answeredQuestions = 0;
        this.questionTimes = [];
        this.questionStartTime = null;
    }

    startQuestion() {
        this.questionStartTime = Date.now();
    }

    answerQuestion(correct) {
        const elapsed = this.questionStartTime ? (Date.now() - this.questionStartTime) / 1000 : 0;
        this.questionTimes.push({
            time: elapsed,
            correct: correct
        });
        this.answeredQuestions++;
        this.questionStartTime = null;
        return elapsed;
    }

    getProgress() {
        return {
            answered: this.answeredQuestions,
            total: this.totalQuestions,
            percentage: Math.round((this.answeredQuestions / this.totalQuestions) * 100)
        };
    }

    getResults() {
        const correct = this.questionTimes.filter(q => q.correct).length;
        const totalTime = this.questionTimes.reduce((a, b) => a + b.time, 0);
        const avgTime = this.questionTimes.length > 0 ? totalTime / this.questionTimes.length : 0;

        return {
            correct: correct,
            total: this.answeredQuestions,
            percentage: Math.round((correct / this.answeredQuestions) * 100) || 0,
            totalTime: this.formatTime(Math.floor(totalTime)),
            avgTimePerQuestion: avgTime.toFixed(1),
            questionTimes: [...this.questionTimes]
        };
    }

    resetTest() {
        this.reset();
        this.answeredQuestions = 0;
        this.questionTimes = [];
        this.questionStartTime = null;
    }
}

// Export timers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Timer, SessionTimer, AutoPlayTimer, TestModeTimer };
}
