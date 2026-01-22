// Statistics Module - Tracks and persists user progress

class StatsManager {
    constructor() {
        this.storageKey = 'numberSenseStats';
        this.data = this.loadStats();
    }

    // Load stats from localStorage
    loadStats() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.error('Error loading stats:', e);
        }

        // Return default stats structure
        return {
            totalSessions: 0,
            totalCardsStudied: 0,
            totalCorrect: 0,
            totalTime: 0, // in seconds
            streak: {
                current: 0,
                best: 0,
                lastPracticeDate: null
            },
            categoryStats: {},
            missedCards: [], // Array of card IDs that were missed
            sessionHistory: [], // Last 30 sessions
            achievements: [],
            lastUpdated: null
        };
    }

    // Save stats to localStorage
    saveStats() {
        try {
            this.data.lastUpdated = new Date().toISOString();
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {
            console.error('Error saving stats:', e);
        }
    }

    // Start a new session
    startSession() {
        return {
            startTime: Date.now(),
            cardsStudied: 0,
            correct: 0,
            cardResults: [],
            categories: new Set()
        };
    }

    // End a session and record results
    endSession(session) {
        const duration = Math.floor((Date.now() - session.startTime) / 1000);

        this.data.totalSessions++;
        this.data.totalCardsStudied += session.cardsStudied;
        this.data.totalCorrect += session.correct;
        this.data.totalTime += duration;

        // Update streak
        this.updateStreak();

        // Add to session history (keep last 30)
        this.data.sessionHistory.unshift({
            date: new Date().toISOString(),
            cardsStudied: session.cardsStudied,
            correct: session.correct,
            duration: duration,
            categories: Array.from(session.categories)
        });

        if (this.data.sessionHistory.length > 30) {
            this.data.sessionHistory = this.data.sessionHistory.slice(0, 30);
        }

        // Update category stats
        session.cardResults.forEach(result => {
            this.updateCategoryStats(result.category, result.correct);
        });

        // Check for achievements
        this.checkAchievements(session);

        this.saveStats();
    }

    // Record a card result
    recordCardResult(cardId, category, correct) {
        // Update category stats
        if (!this.data.categoryStats[category]) {
            this.data.categoryStats[category] = {
                attempted: 0,
                correct: 0
            };
        }
        this.data.categoryStats[category].attempted++;
        if (correct) {
            this.data.categoryStats[category].correct++;
        }

        // Track missed cards
        if (!correct) {
            if (!this.data.missedCards.includes(cardId)) {
                this.data.missedCards.push(cardId);
            }
        } else {
            // Remove from missed if answered correctly
            const index = this.data.missedCards.indexOf(cardId);
            if (index > -1) {
                this.data.missedCards.splice(index, 1);
            }
        }
    }

    // Update category statistics
    updateCategoryStats(category, correct) {
        if (!this.data.categoryStats[category]) {
            this.data.categoryStats[category] = {
                attempted: 0,
                correct: 0
            };
        }
        this.data.categoryStats[category].attempted++;
        if (correct) {
            this.data.categoryStats[category].correct++;
        }
    }

    // Update daily streak
    updateStreak() {
        const today = new Date().toDateString();
        const lastPractice = this.data.streak.lastPracticeDate;

        if (!lastPractice) {
            this.data.streak.current = 1;
            this.data.streak.lastPracticeDate = today;
        } else {
            const lastDate = new Date(lastPractice);
            const todayDate = new Date(today);
            const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

            if (diffDays === 0) {
                // Same day, streak stays the same
            } else if (diffDays === 1) {
                // Consecutive day
                this.data.streak.current++;
            } else {
                // Streak broken
                this.data.streak.current = 1;
            }
            this.data.streak.lastPracticeDate = today;
        }

        // Update best streak
        if (this.data.streak.current > this.data.streak.best) {
            this.data.streak.best = this.data.streak.current;
        }
    }

    // Check and award achievements
    checkAchievements(session) {
        const newAchievements = [];

        // First practice
        if (this.data.totalSessions === 1) {
            newAchievements.push({
                id: 'first_practice',
                name: 'First Steps',
                description: 'Complete your first practice session',
                icon: '🌟',
                date: new Date().toISOString()
            });
        }

        // 10 sessions
        if (this.data.totalSessions === 10) {
            newAchievements.push({
                id: 'ten_sessions',
                name: 'Getting Started',
                description: 'Complete 10 practice sessions',
                icon: '📚',
                date: new Date().toISOString()
            });
        }

        // 100 cards studied
        if (this.data.totalCardsStudied >= 100 && !this.hasAchievement('century')) {
            newAchievements.push({
                id: 'century',
                name: 'Century Club',
                description: 'Study 100 flashcards',
                icon: '💯',
                date: new Date().toISOString()
            });
        }

        // Perfect session (10+ cards, 100% correct)
        if (session.cardsStudied >= 10 && session.correct === session.cardsStudied) {
            newAchievements.push({
                id: 'perfect_' + Date.now(),
                name: 'Perfect Practice',
                description: 'Get all cards correct in a session',
                icon: '⭐',
                date: new Date().toISOString()
            });
        }

        // 7-day streak
        if (this.data.streak.current === 7 && !this.hasAchievement('week_streak')) {
            newAchievements.push({
                id: 'week_streak',
                name: 'Week Warrior',
                description: 'Practice for 7 days in a row',
                icon: '🔥',
                date: new Date().toISOString()
            });
        }

        // Add new achievements
        newAchievements.forEach(achievement => {
            if (!this.hasAchievement(achievement.id)) {
                this.data.achievements.push(achievement);
            }
        });

        return newAchievements;
    }

    hasAchievement(id) {
        return this.data.achievements.some(a => a.id === id || a.id.startsWith(id + '_'));
    }

    // Get statistics summary
    getSummary() {
        const avgScore = this.data.totalCardsStudied > 0
            ? Math.round((this.data.totalCorrect / this.data.totalCardsStudied) * 100)
            : 0;

        return {
            totalSessions: this.data.totalSessions,
            totalCardsStudied: this.data.totalCardsStudied,
            totalCorrect: this.data.totalCorrect,
            averageScore: avgScore,
            totalTime: this.formatTime(this.data.totalTime),
            currentStreak: this.data.streak.current,
            bestStreak: this.data.streak.best,
            achievements: this.data.achievements.length
        };
    }

    // Get category statistics
    getCategoryStats() {
        const stats = [];
        for (const [category, data] of Object.entries(this.data.categoryStats)) {
            stats.push({
                category: category,
                attempted: data.attempted,
                correct: data.correct,
                percentage: data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0
            });
        }
        return stats.sort((a, b) => a.percentage - b.percentage);
    }

    // Get weakest categories (for focused practice)
    getWeakCategories(limit = 5) {
        return this.getCategoryStats()
            .filter(s => s.attempted >= 5) // Only include categories with enough data
            .slice(0, limit);
    }

    // Get missed cards for review
    getMissedCards() {
        return [...this.data.missedCards];
    }

    // Get recent sessions
    getRecentSessions(limit = 10) {
        return this.data.sessionHistory.slice(0, limit);
    }

    // Get achievements
    getAchievements() {
        return [...this.data.achievements];
    }

    // Format time in mm:ss or hh:mm:ss
    formatTime(seconds) {
        if (seconds < 3600) {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }
        const hours = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // Reset all statistics
    resetAll() {
        localStorage.removeItem(this.storageKey);
        this.data = this.loadStats();
    }

    // Export stats as JSON
    exportStats() {
        return JSON.stringify(this.data, null, 2);
    }

    // Import stats from JSON
    importStats(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            this.data = imported;
            this.saveStats();
            return true;
        } catch (e) {
            console.error('Error importing stats:', e);
            return false;
        }
    }
}

// Create global stats manager instance
const statsManager = new StatsManager();

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StatsManager, statsManager };
}
