// Flashcard Data - Number Sense Practice for Grade 2-3
// Contains 200+ flashcards organized by category

const FLASHCARD_DATA = {
    categories: [
        {
            id: 'addition',
            name: 'Addition Facts',
            subcategories: [
                { id: 'add-single', name: 'Single-digit (0-10)' },
                { id: 'add-two', name: 'Two-digit addition' },
                { id: 'add-three', name: 'Three-digit addition' },
                { id: 'add-four', name: 'Four-digit addition' }
            ]
        },
        {
            id: 'subtraction',
            name: 'Subtraction Facts',
            subcategories: [
                { id: 'sub-single', name: 'Single-digit (0-10)' },
                { id: 'sub-two', name: 'Two-digit subtraction' },
                { id: 'sub-three', name: 'Three-digit subtraction' }
            ]
        },
        {
            id: 'multiplication',
            name: 'Multiplication Facts',
            subcategories: [
                { id: 'mult-0-5', name: 'Tables 0-5' },
                { id: 'mult-6-10', name: 'Tables 6-10' },
                { id: 'mult-2x1', name: 'Two-digit × one-digit' }
            ]
        },
        {
            id: 'division',
            name: 'Division Facts',
            subcategories: [
                { id: 'div-basic', name: 'Basic division (÷2 through ÷10)' },
                { id: 'div-2x1', name: 'Two-digit ÷ one-digit' }
            ]
        },
        {
            id: 'place-value',
            name: 'Place Value & Numbers',
            subcategories: [
                { id: 'pv-identify', name: 'Identify digit place' },
                { id: 'pv-compare', name: 'Compare numbers' },
                { id: 'pv-rounding', name: 'Rounding numbers' },
                { id: 'pv-halfway', name: 'Halfway between' }
            ]
        },
        {
            id: 'patterns',
            name: 'Patterns & Sequences',
            subcategories: [
                { id: 'pat-skip', name: 'Skip counting' },
                { id: 'pat-sequence', name: 'What comes next?' }
            ]
        },
        {
            id: 'fractions',
            name: 'Fractions',
            subcategories: [
                { id: 'frac-simplify', name: 'Simplify fractions' },
                { id: 'frac-compare', name: 'Compare fractions' },
                { id: 'frac-add', name: 'Add fractions' },
                { id: 'frac-equivalent', name: 'Equivalent fractions' }
            ]
        },
        {
            id: 'decimals',
            name: 'Decimals',
            subcategories: [
                { id: 'dec-add', name: 'Decimal addition' },
                { id: 'dec-sub', name: 'Decimal subtraction' }
            ]
        },
        {
            id: 'money',
            name: 'Money',
            subcategories: [
                { id: 'money-count', name: 'Counting money' },
                { id: 'money-change', name: 'Making change' }
            ]
        },
        {
            id: 'time',
            name: 'Time',
            subcategories: [
                { id: 'time-read', name: 'Reading clocks' },
                { id: 'time-elapsed', name: 'Elapsed time' }
            ]
        },
        {
            id: 'measurement',
            name: 'Measurement',
            subcategories: [
                { id: 'meas-length', name: 'Length conversions' },
                { id: 'meas-volume', name: 'Volume conversions' }
            ]
        },
        {
            id: 'geometry',
            name: 'Geometry',
            subcategories: [
                { id: 'geo-shapes', name: 'Shapes and sides' },
                { id: 'geo-perimeter', name: 'Perimeter' },
                { id: 'geo-area', name: 'Area' }
            ]
        },
        {
            id: 'squares',
            name: 'Squares & Square Roots',
            subcategories: [
                { id: 'sq-basic', name: 'Squares 1-15' },
                { id: 'sqrt-basic', name: 'Square roots' }
            ]
        },
        {
            id: 'roman',
            name: 'Roman Numerals',
            subcategories: [
                { id: 'roman-to-arabic', name: 'Roman to Arabic' },
                { id: 'arabic-to-roman', name: 'Arabic to Roman' }
            ]
        },
        {
            id: 'order-ops',
            name: 'Order of Operations',
            subcategories: [
                { id: 'order-basic', name: 'Basic operations' }
            ]
        },
        {
            id: 'missing',
            name: 'Missing Numbers',
            subcategories: [
                { id: 'missing-add', name: 'Missing addends' },
                { id: 'missing-mult', name: 'Missing factors' }
            ]
        },
        {
            id: 'number-theory',
            name: 'Number Theory',
            subcategories: [
                { id: 'prime', name: 'Prime numbers' },
                { id: 'composite', name: 'Composite numbers' }
            ]
        },
        {
            id: 'percent',
            name: 'Percentages',
            subcategories: [
                { id: 'pct-basic', name: 'Basic percentages' }
            ]
        },
        {
            id: 'word-problems',
            name: 'Word Problems',
            subcategories: [
                { id: 'wp-add', name: 'Addition word problems' },
                { id: 'wp-sub', name: 'Subtraction word problems' },
                { id: 'wp-mult', name: 'Multiplication word problems' }
            ]
        }
    ],

    cards: [
        // === ADDITION FACTS ===
        // Single-digit
        { id: 1, category: 'addition', subcategory: 'add-single', question: '7 + 8 = ?', answer: '15', difficulty: 'easy' },
        { id: 2, category: 'addition', subcategory: 'add-single', question: '9 + 6 = ?', answer: '15', difficulty: 'easy' },
        { id: 3, category: 'addition', subcategory: 'add-single', question: '8 + 5 = ?', answer: '13', difficulty: 'easy' },
        { id: 4, category: 'addition', subcategory: 'add-single', question: '6 + 7 = ?', answer: '13', difficulty: 'easy' },
        { id: 5, category: 'addition', subcategory: 'add-single', question: '9 + 9 = ?', answer: '18', difficulty: 'easy' },
        { id: 6, category: 'addition', subcategory: 'add-single', question: '8 + 8 = ?', answer: '16', difficulty: 'easy' },
        { id: 7, category: 'addition', subcategory: 'add-single', question: '7 + 5 = ?', answer: '12', difficulty: 'easy' },
        { id: 8, category: 'addition', subcategory: 'add-single', question: '9 + 7 = ?', answer: '16', difficulty: 'easy' },
        { id: 9, category: 'addition', subcategory: 'add-single', question: '6 + 6 = ?', answer: '12', difficulty: 'easy' },
        { id: 10, category: 'addition', subcategory: 'add-single', question: '8 + 9 = ?', answer: '17', difficulty: 'easy' },

        // Two-digit addition
        { id: 11, category: 'addition', subcategory: 'add-two', question: '25 + 37 = ?', answer: '62', difficulty: 'medium' },
        { id: 12, category: 'addition', subcategory: 'add-two', question: '48 + 35 = ?', answer: '83', difficulty: 'medium' },
        { id: 13, category: 'addition', subcategory: 'add-two', question: '56 + 27 = ?', answer: '83', difficulty: 'medium' },
        { id: 14, category: 'addition', subcategory: 'add-two', question: '73 + 19 = ?', answer: '92', difficulty: 'medium' },
        { id: 15, category: 'addition', subcategory: 'add-two', question: '45 + 45 = ?', answer: '90', difficulty: 'medium' },
        { id: 16, category: 'addition', subcategory: 'add-two', question: '67 + 28 = ?', answer: '95', difficulty: 'medium' },
        { id: 17, category: 'addition', subcategory: 'add-two', question: '34 + 58 = ?', answer: '92', difficulty: 'medium' },
        { id: 18, category: 'addition', subcategory: 'add-two', question: '82 + 19 = ?', answer: '101', difficulty: 'medium' },

        // Three-digit addition
        { id: 19, category: 'addition', subcategory: 'add-three', question: '234 + 567 = ?', answer: '801', difficulty: 'hard' },
        { id: 20, category: 'addition', subcategory: 'add-three', question: '456 + 378 = ?', answer: '834', difficulty: 'hard' },
        { id: 21, category: 'addition', subcategory: 'add-three', question: '125 + 875 = ?', answer: '1000', difficulty: 'hard' },
        { id: 22, category: 'addition', subcategory: 'add-three', question: '348 + 256 = ?', answer: '604', difficulty: 'hard' },

        // Four-digit addition
        { id: 23, category: 'addition', subcategory: 'add-four', question: '1234 + 5678 = ?', answer: '6912', difficulty: 'hard' },
        { id: 24, category: 'addition', subcategory: 'add-four', question: '2500 + 3500 = ?', answer: '6000', difficulty: 'hard' },

        // === SUBTRACTION FACTS ===
        // Single-digit
        { id: 25, category: 'subtraction', subcategory: 'sub-single', question: '15 - 7 = ?', answer: '8', difficulty: 'easy' },
        { id: 26, category: 'subtraction', subcategory: 'sub-single', question: '18 - 9 = ?', answer: '9', difficulty: 'easy' },
        { id: 27, category: 'subtraction', subcategory: 'sub-single', question: '14 - 6 = ?', answer: '8', difficulty: 'easy' },
        { id: 28, category: 'subtraction', subcategory: 'sub-single', question: '16 - 8 = ?', answer: '8', difficulty: 'easy' },
        { id: 29, category: 'subtraction', subcategory: 'sub-single', question: '13 - 5 = ?', answer: '8', difficulty: 'easy' },
        { id: 30, category: 'subtraction', subcategory: 'sub-single', question: '17 - 9 = ?', answer: '8', difficulty: 'easy' },
        { id: 31, category: 'subtraction', subcategory: 'sub-single', question: '12 - 7 = ?', answer: '5', difficulty: 'easy' },
        { id: 32, category: 'subtraction', subcategory: 'sub-single', question: '11 - 4 = ?', answer: '7', difficulty: 'easy' },

        // Two-digit subtraction
        { id: 33, category: 'subtraction', subcategory: 'sub-two', question: '85 - 37 = ?', answer: '48', difficulty: 'medium' },
        { id: 34, category: 'subtraction', subcategory: 'sub-two', question: '72 - 45 = ?', answer: '27', difficulty: 'medium' },
        { id: 35, category: 'subtraction', subcategory: 'sub-two', question: '91 - 56 = ?', answer: '35', difficulty: 'medium' },
        { id: 36, category: 'subtraction', subcategory: 'sub-two', question: '63 - 28 = ?', answer: '35', difficulty: 'medium' },
        { id: 37, category: 'subtraction', subcategory: 'sub-two', question: '100 - 47 = ?', answer: '53', difficulty: 'medium' },
        { id: 38, category: 'subtraction', subcategory: 'sub-two', question: '54 - 29 = ?', answer: '25', difficulty: 'medium' },

        // Three-digit subtraction
        { id: 39, category: 'subtraction', subcategory: 'sub-three', question: '500 - 237 = ?', answer: '263', difficulty: 'hard' },
        { id: 40, category: 'subtraction', subcategory: 'sub-three', question: '843 - 567 = ?', answer: '276', difficulty: 'hard' },
        { id: 41, category: 'subtraction', subcategory: 'sub-three', question: '1000 - 456 = ?', answer: '544', difficulty: 'hard' },

        // === MULTIPLICATION FACTS ===
        // Tables 0-5
        { id: 42, category: 'multiplication', subcategory: 'mult-0-5', question: '3 × 4 = ?', answer: '12', difficulty: 'easy' },
        { id: 43, category: 'multiplication', subcategory: 'mult-0-5', question: '5 × 5 = ?', answer: '25', difficulty: 'easy' },
        { id: 44, category: 'multiplication', subcategory: 'mult-0-5', question: '4 × 5 = ?', answer: '20', difficulty: 'easy' },
        { id: 45, category: 'multiplication', subcategory: 'mult-0-5', question: '3 × 5 = ?', answer: '15', difficulty: 'easy' },
        { id: 46, category: 'multiplication', subcategory: 'mult-0-5', question: '2 × 7 = ?', answer: '14', difficulty: 'easy' },
        { id: 47, category: 'multiplication', subcategory: 'mult-0-5', question: '4 × 4 = ?', answer: '16', difficulty: 'easy' },
        { id: 48, category: 'multiplication', subcategory: 'mult-0-5', question: '5 × 3 = ?', answer: '15', difficulty: 'easy' },
        { id: 49, category: 'multiplication', subcategory: 'mult-0-5', question: '2 × 9 = ?', answer: '18', difficulty: 'easy' },
        { id: 50, category: 'multiplication', subcategory: 'mult-0-5', question: '4 × 6 = ?', answer: '24', difficulty: 'easy' },

        // Tables 6-10
        { id: 51, category: 'multiplication', subcategory: 'mult-6-10', question: '7 × 8 = ?', answer: '56', difficulty: 'medium' },
        { id: 52, category: 'multiplication', subcategory: 'mult-6-10', question: '6 × 7 = ?', answer: '42', difficulty: 'medium' },
        { id: 53, category: 'multiplication', subcategory: 'mult-6-10', question: '8 × 9 = ?', answer: '72', difficulty: 'medium' },
        { id: 54, category: 'multiplication', subcategory: 'mult-6-10', question: '9 × 9 = ?', answer: '81', difficulty: 'medium' },
        { id: 55, category: 'multiplication', subcategory: 'mult-6-10', question: '7 × 7 = ?', answer: '49', difficulty: 'medium' },
        { id: 56, category: 'multiplication', subcategory: 'mult-6-10', question: '6 × 8 = ?', answer: '48', difficulty: 'medium' },
        { id: 57, category: 'multiplication', subcategory: 'mult-6-10', question: '8 × 8 = ?', answer: '64', difficulty: 'medium' },
        { id: 58, category: 'multiplication', subcategory: 'mult-6-10', question: '9 × 7 = ?', answer: '63', difficulty: 'medium' },
        { id: 59, category: 'multiplication', subcategory: 'mult-6-10', question: '10 × 10 = ?', answer: '100', difficulty: 'medium' },
        { id: 60, category: 'multiplication', subcategory: 'mult-6-10', question: '6 × 9 = ?', answer: '54', difficulty: 'medium' },

        // Two-digit × one-digit
        { id: 61, category: 'multiplication', subcategory: 'mult-2x1', question: '12 × 5 = ?', answer: '60', difficulty: 'medium' },
        { id: 62, category: 'multiplication', subcategory: 'mult-2x1', question: '15 × 4 = ?', answer: '60', difficulty: 'medium' },
        { id: 63, category: 'multiplication', subcategory: 'mult-2x1', question: '11 × 7 = ?', answer: '77', difficulty: 'medium' },
        { id: 64, category: 'multiplication', subcategory: 'mult-2x1', question: '25 × 4 = ?', answer: '100', difficulty: 'medium' },
        { id: 65, category: 'multiplication', subcategory: 'mult-2x1', question: '13 × 3 = ?', answer: '39', difficulty: 'medium' },

        // === DIVISION FACTS ===
        // Basic division
        { id: 66, category: 'division', subcategory: 'div-basic', question: '24 ÷ 6 = ?', answer: '4', difficulty: 'medium' },
        { id: 67, category: 'division', subcategory: 'div-basic', question: '45 ÷ 9 = ?', answer: '5', difficulty: 'medium' },
        { id: 68, category: 'division', subcategory: 'div-basic', question: '56 ÷ 8 = ?', answer: '7', difficulty: 'medium' },
        { id: 69, category: 'division', subcategory: 'div-basic', question: '72 ÷ 9 = ?', answer: '8', difficulty: 'medium' },
        { id: 70, category: 'division', subcategory: 'div-basic', question: '63 ÷ 7 = ?', answer: '9', difficulty: 'medium' },
        { id: 71, category: 'division', subcategory: 'div-basic', question: '48 ÷ 6 = ?', answer: '8', difficulty: 'medium' },
        { id: 72, category: 'division', subcategory: 'div-basic', question: '81 ÷ 9 = ?', answer: '9', difficulty: 'medium' },
        { id: 73, category: 'division', subcategory: 'div-basic', question: '35 ÷ 5 = ?', answer: '7', difficulty: 'medium' },

        // Two-digit ÷ one-digit
        { id: 74, category: 'division', subcategory: 'div-2x1', question: '84 ÷ 7 = ?', answer: '12', difficulty: 'hard' },
        { id: 75, category: 'division', subcategory: 'div-2x1', question: '96 ÷ 8 = ?', answer: '12', difficulty: 'hard' },
        { id: 76, category: 'division', subcategory: 'div-2x1', question: '75 ÷ 5 = ?', answer: '15', difficulty: 'hard' },

        // === PLACE VALUE ===
        // Identify digit place
        { id: 77, category: 'place-value', subcategory: 'pv-identify', question: 'What digit is in the tens place of 4,567?', answer: '6', difficulty: 'easy' },
        { id: 78, category: 'place-value', subcategory: 'pv-identify', question: 'What digit is in the hundreds place of 3,842?', answer: '8', difficulty: 'easy' },
        { id: 79, category: 'place-value', subcategory: 'pv-identify', question: 'What digit is in the ones place of 9,135?', answer: '5', difficulty: 'easy' },
        { id: 80, category: 'place-value', subcategory: 'pv-identify', question: 'What digit is in the thousands place of 7,269?', answer: '7', difficulty: 'easy' },

        // Compare numbers
        { id: 81, category: 'place-value', subcategory: 'pv-compare', question: 'Which is larger: 456 or 465?', answer: '465', difficulty: 'easy' },
        { id: 82, category: 'place-value', subcategory: 'pv-compare', question: 'Which is smaller: 789 or 798?', answer: '789', difficulty: 'easy' },
        { id: 83, category: 'place-value', subcategory: 'pv-compare', question: 'Which is larger: 1,234 or 1,324?', answer: '1,324', difficulty: 'medium' },

        // Rounding
        { id: 84, category: 'place-value', subcategory: 'pv-rounding', question: 'Round 67 to the nearest 10', answer: '70', difficulty: 'easy' },
        { id: 85, category: 'place-value', subcategory: 'pv-rounding', question: 'Round 345 to the nearest 100', answer: '300', difficulty: 'medium' },
        { id: 86, category: 'place-value', subcategory: 'pv-rounding', question: 'Round 2,567 to the nearest 1000', answer: '3,000', difficulty: 'medium' },
        { id: 87, category: 'place-value', subcategory: 'pv-rounding', question: 'Round 84 to the nearest 10', answer: '80', difficulty: 'easy' },

        // Halfway between
        { id: 88, category: 'place-value', subcategory: 'pv-halfway', question: 'What number is halfway between 10 and 20?', answer: '15', difficulty: 'easy' },
        { id: 89, category: 'place-value', subcategory: 'pv-halfway', question: 'What number is halfway between 50 and 100?', answer: '75', difficulty: 'easy' },
        { id: 90, category: 'place-value', subcategory: 'pv-halfway', question: 'What number is halfway between 24 and 36?', answer: '30', difficulty: 'medium' },

        // === PATTERNS & SEQUENCES ===
        // Skip counting
        { id: 91, category: 'patterns', subcategory: 'pat-skip', question: 'Skip count by 5s: 15, 20, 25, ___', answer: '30', difficulty: 'easy' },
        { id: 92, category: 'patterns', subcategory: 'pat-skip', question: 'Skip count by 3s: 12, 15, 18, ___', answer: '21', difficulty: 'easy' },
        { id: 93, category: 'patterns', subcategory: 'pat-skip', question: 'Skip count by 4s: 16, 20, 24, ___', answer: '28', difficulty: 'easy' },
        { id: 94, category: 'patterns', subcategory: 'pat-skip', question: 'Skip count by 10s: 40, 50, 60, ___', answer: '70', difficulty: 'easy' },

        // Sequences
        { id: 95, category: 'patterns', subcategory: 'pat-sequence', question: 'What comes next? 2, 4, 6, 8, ___', answer: '10', difficulty: 'easy' },
        { id: 96, category: 'patterns', subcategory: 'pat-sequence', question: 'What comes next? 5, 10, 15, 20, ___', answer: '25', difficulty: 'easy' },
        { id: 97, category: 'patterns', subcategory: 'pat-sequence', question: 'What comes next? 1, 4, 9, 16, ___', answer: '25', difficulty: 'hard' },

        // === FRACTIONS ===
        // Simplify fractions
        { id: 98, category: 'fractions', subcategory: 'frac-simplify', question: 'Simplify: 4/8 = ?', answer: '1/2', difficulty: 'easy' },
        { id: 99, category: 'fractions', subcategory: 'frac-simplify', question: 'Simplify: 6/9 = ?', answer: '2/3', difficulty: 'medium' },
        { id: 100, category: 'fractions', subcategory: 'frac-simplify', question: 'Simplify: 10/15 = ?', answer: '2/3', difficulty: 'medium' },
        { id: 101, category: 'fractions', subcategory: 'frac-simplify', question: 'Simplify: 4/12 = ?', answer: '1/3', difficulty: 'medium' },

        // Compare fractions
        { id: 102, category: 'fractions', subcategory: 'frac-compare', question: 'Which is larger: 1/2 or 1/3?', answer: '1/2', difficulty: 'easy' },
        { id: 103, category: 'fractions', subcategory: 'frac-compare', question: 'Which is larger: 3/4 or 2/3?', answer: '3/4', difficulty: 'medium' },
        { id: 104, category: 'fractions', subcategory: 'frac-compare', question: 'Which is smaller: 1/4 or 1/5?', answer: '1/5', difficulty: 'easy' },

        // Add fractions
        { id: 105, category: 'fractions', subcategory: 'frac-add', question: '1/4 + 2/4 = ?', answer: '3/4', difficulty: 'easy' },
        { id: 106, category: 'fractions', subcategory: 'frac-add', question: '2/5 + 1/5 = ?', answer: '3/5', difficulty: 'easy' },
        { id: 107, category: 'fractions', subcategory: 'frac-add', question: '3/8 + 4/8 = ?', answer: '7/8', difficulty: 'easy' },

        // Equivalent fractions
        { id: 108, category: 'fractions', subcategory: 'frac-equivalent', question: '1/2 = ?/4', answer: '2', difficulty: 'easy' },
        { id: 109, category: 'fractions', subcategory: 'frac-equivalent', question: '2/3 = ?/6', answer: '4', difficulty: 'medium' },
        { id: 110, category: 'fractions', subcategory: 'frac-equivalent', question: '3/4 = ?/8', answer: '6', difficulty: 'medium' },

        // === DECIMALS ===
        // Decimal addition
        { id: 111, category: 'decimals', subcategory: 'dec-add', question: '0.5 + 0.3 = ?', answer: '0.8', difficulty: 'easy' },
        { id: 112, category: 'decimals', subcategory: 'dec-add', question: '1.25 + 0.75 = ?', answer: '2', difficulty: 'medium' },
        { id: 113, category: 'decimals', subcategory: 'dec-add', question: '2.4 + 1.8 = ?', answer: '4.2', difficulty: 'medium' },

        // Decimal subtraction
        { id: 114, category: 'decimals', subcategory: 'dec-sub', question: '1.0 - 0.3 = ?', answer: '0.7', difficulty: 'easy' },
        { id: 115, category: 'decimals', subcategory: 'dec-sub', question: '5.5 - 2.3 = ?', answer: '3.2', difficulty: 'medium' },

        // === MONEY ===
        // Counting money
        { id: 116, category: 'money', subcategory: 'money-count', question: '2 quarters + 3 dimes = ?¢', answer: '80¢', difficulty: 'easy' },
        { id: 117, category: 'money', subcategory: 'money-count', question: '1 quarter + 2 nickels + 3 pennies = ?¢', answer: '38¢', difficulty: 'medium' },
        { id: 118, category: 'money', subcategory: 'money-count', question: '4 dimes + 5 pennies = ?¢', answer: '45¢', difficulty: 'easy' },

        // Making change
        { id: 119, category: 'money', subcategory: 'money-change', question: 'You pay $1.00 for a 75¢ item. Change = ?', answer: '25¢', difficulty: 'easy' },
        { id: 120, category: 'money', subcategory: 'money-change', question: 'You pay $5.00 for a $3.50 item. Change = ?', answer: '$1.50', difficulty: 'medium' },

        // === TIME ===
        // Elapsed time
        { id: 121, category: 'time', subcategory: 'time-elapsed', question: 'From 2:00 PM to 5:00 PM = ? hours', answer: '3', difficulty: 'easy' },
        { id: 122, category: 'time', subcategory: 'time-elapsed', question: 'From 9:30 AM to 11:00 AM = ? minutes', answer: '90', difficulty: 'medium' },
        { id: 123, category: 'time', subcategory: 'time-elapsed', question: '1 hour = ? minutes', answer: '60', difficulty: 'easy' },
        { id: 124, category: 'time', subcategory: 'time-elapsed', question: '2 hours = ? minutes', answer: '120', difficulty: 'easy' },

        // === MEASUREMENT ===
        // Length
        { id: 125, category: 'measurement', subcategory: 'meas-length', question: '1 foot = ? inches', answer: '12', difficulty: 'easy' },
        { id: 126, category: 'measurement', subcategory: 'meas-length', question: '1 yard = ? feet', answer: '3', difficulty: 'easy' },
        { id: 127, category: 'measurement', subcategory: 'meas-length', question: '2 feet = ? inches', answer: '24', difficulty: 'easy' },
        { id: 128, category: 'measurement', subcategory: 'meas-length', question: '36 inches = ? feet', answer: '3', difficulty: 'medium' },

        // Volume
        { id: 129, category: 'measurement', subcategory: 'meas-volume', question: '1 gallon = ? quarts', answer: '4', difficulty: 'easy' },
        { id: 130, category: 'measurement', subcategory: 'meas-volume', question: '1 quart = ? pints', answer: '2', difficulty: 'easy' },
        { id: 131, category: 'measurement', subcategory: 'meas-volume', question: '1 pint = ? cups', answer: '2', difficulty: 'easy' },

        // === GEOMETRY ===
        // Shapes and sides
        { id: 132, category: 'geometry', subcategory: 'geo-shapes', question: 'How many sides does a triangle have?', answer: '3', difficulty: 'easy' },
        { id: 133, category: 'geometry', subcategory: 'geo-shapes', question: 'How many sides does a pentagon have?', answer: '5', difficulty: 'easy' },
        { id: 134, category: 'geometry', subcategory: 'geo-shapes', question: 'How many sides does a hexagon have?', answer: '6', difficulty: 'easy' },
        { id: 135, category: 'geometry', subcategory: 'geo-shapes', question: 'How many sides does an octagon have?', answer: '8', difficulty: 'easy' },

        // Perimeter
        { id: 136, category: 'geometry', subcategory: 'geo-perimeter', question: 'Perimeter of a square with side 5 = ?', answer: '20', difficulty: 'easy' },
        { id: 137, category: 'geometry', subcategory: 'geo-perimeter', question: 'Perimeter of rectangle: L=6, W=4 = ?', answer: '20', difficulty: 'medium' },
        { id: 138, category: 'geometry', subcategory: 'geo-perimeter', question: 'Perimeter of triangle: 3, 4, 5 = ?', answer: '12', difficulty: 'easy' },

        // Area
        { id: 139, category: 'geometry', subcategory: 'geo-area', question: 'Area of square with side 4 = ?', answer: '16', difficulty: 'easy' },
        { id: 140, category: 'geometry', subcategory: 'geo-area', question: 'Area of rectangle: L=5, W=3 = ?', answer: '15', difficulty: 'easy' },
        { id: 141, category: 'geometry', subcategory: 'geo-area', question: 'Area of rectangle: L=8, W=6 = ?', answer: '48', difficulty: 'medium' },

        // === SQUARES & SQUARE ROOTS ===
        // Squares
        { id: 142, category: 'squares', subcategory: 'sq-basic', question: '1² = ?', answer: '1', difficulty: 'easy' },
        { id: 143, category: 'squares', subcategory: 'sq-basic', question: '2² = ?', answer: '4', difficulty: 'easy' },
        { id: 144, category: 'squares', subcategory: 'sq-basic', question: '3² = ?', answer: '9', difficulty: 'easy' },
        { id: 145, category: 'squares', subcategory: 'sq-basic', question: '4² = ?', answer: '16', difficulty: 'easy' },
        { id: 146, category: 'squares', subcategory: 'sq-basic', question: '5² = ?', answer: '25', difficulty: 'easy' },
        { id: 147, category: 'squares', subcategory: 'sq-basic', question: '6² = ?', answer: '36', difficulty: 'easy' },
        { id: 148, category: 'squares', subcategory: 'sq-basic', question: '7² = ?', answer: '49', difficulty: 'medium' },
        { id: 149, category: 'squares', subcategory: 'sq-basic', question: '8² = ?', answer: '64', difficulty: 'medium' },
        { id: 150, category: 'squares', subcategory: 'sq-basic', question: '9² = ?', answer: '81', difficulty: 'medium' },
        { id: 151, category: 'squares', subcategory: 'sq-basic', question: '10² = ?', answer: '100', difficulty: 'easy' },
        { id: 152, category: 'squares', subcategory: 'sq-basic', question: '11² = ?', answer: '121', difficulty: 'medium' },
        { id: 153, category: 'squares', subcategory: 'sq-basic', question: '12² = ?', answer: '144', difficulty: 'medium' },

        // Square roots
        { id: 154, category: 'squares', subcategory: 'sqrt-basic', question: '√4 = ?', answer: '2', difficulty: 'easy' },
        { id: 155, category: 'squares', subcategory: 'sqrt-basic', question: '√9 = ?', answer: '3', difficulty: 'easy' },
        { id: 156, category: 'squares', subcategory: 'sqrt-basic', question: '√16 = ?', answer: '4', difficulty: 'easy' },
        { id: 157, category: 'squares', subcategory: 'sqrt-basic', question: '√25 = ?', answer: '5', difficulty: 'easy' },
        { id: 158, category: 'squares', subcategory: 'sqrt-basic', question: '√36 = ?', answer: '6', difficulty: 'easy' },
        { id: 159, category: 'squares', subcategory: 'sqrt-basic', question: '√49 = ?', answer: '7', difficulty: 'medium' },
        { id: 160, category: 'squares', subcategory: 'sqrt-basic', question: '√64 = ?', answer: '8', difficulty: 'medium' },
        { id: 161, category: 'squares', subcategory: 'sqrt-basic', question: '√81 = ?', answer: '9', difficulty: 'medium' },
        { id: 162, category: 'squares', subcategory: 'sqrt-basic', question: '√100 = ?', answer: '10', difficulty: 'easy' },

        // === ROMAN NUMERALS ===
        // Roman to Arabic
        { id: 163, category: 'roman', subcategory: 'roman-to-arabic', question: 'V = ?', answer: '5', difficulty: 'easy' },
        { id: 164, category: 'roman', subcategory: 'roman-to-arabic', question: 'X = ?', answer: '10', difficulty: 'easy' },
        { id: 165, category: 'roman', subcategory: 'roman-to-arabic', question: 'XV = ?', answer: '15', difficulty: 'easy' },
        { id: 166, category: 'roman', subcategory: 'roman-to-arabic', question: 'XX = ?', answer: '20', difficulty: 'easy' },
        { id: 167, category: 'roman', subcategory: 'roman-to-arabic', question: 'IV = ?', answer: '4', difficulty: 'medium' },
        { id: 168, category: 'roman', subcategory: 'roman-to-arabic', question: 'IX = ?', answer: '9', difficulty: 'medium' },
        { id: 169, category: 'roman', subcategory: 'roman-to-arabic', question: 'XIV = ?', answer: '14', difficulty: 'medium' },
        { id: 170, category: 'roman', subcategory: 'roman-to-arabic', question: 'L = ?', answer: '50', difficulty: 'medium' },

        // Arabic to Roman
        { id: 171, category: 'roman', subcategory: 'arabic-to-roman', question: '3 = ? (Roman)', answer: 'III', difficulty: 'easy' },
        { id: 172, category: 'roman', subcategory: 'arabic-to-roman', question: '7 = ? (Roman)', answer: 'VII', difficulty: 'easy' },
        { id: 173, category: 'roman', subcategory: 'arabic-to-roman', question: '12 = ? (Roman)', answer: 'XII', difficulty: 'medium' },
        { id: 174, category: 'roman', subcategory: 'arabic-to-roman', question: '18 = ? (Roman)', answer: 'XVIII', difficulty: 'medium' },

        // === ORDER OF OPERATIONS ===
        { id: 175, category: 'order-ops', subcategory: 'order-basic', question: '(2 × 3) + (4 × 2) = ?', answer: '14', difficulty: 'medium' },
        { id: 176, category: 'order-ops', subcategory: 'order-basic', question: '(5 + 3) × 2 = ?', answer: '16', difficulty: 'medium' },
        { id: 177, category: 'order-ops', subcategory: 'order-basic', question: '10 - (2 × 3) = ?', answer: '4', difficulty: 'medium' },
        { id: 178, category: 'order-ops', subcategory: 'order-basic', question: '(4 × 5) - (3 × 4) = ?', answer: '8', difficulty: 'medium' },

        // === MISSING NUMBERS ===
        // Missing addends
        { id: 179, category: 'missing', subcategory: 'missing-add', question: '41 + ___ = 64', answer: '23', difficulty: 'medium' },
        { id: 180, category: 'missing', subcategory: 'missing-add', question: '___ + 35 = 72', answer: '37', difficulty: 'medium' },
        { id: 181, category: 'missing', subcategory: 'missing-add', question: '28 + ___ = 50', answer: '22', difficulty: 'easy' },

        // Missing factors
        { id: 182, category: 'missing', subcategory: 'missing-mult', question: '___ × 7 = 56', answer: '8', difficulty: 'medium' },
        { id: 183, category: 'missing', subcategory: 'missing-mult', question: '9 × ___ = 72', answer: '8', difficulty: 'medium' },
        { id: 184, category: 'missing', subcategory: 'missing-mult', question: '___ × 6 = 42', answer: '7', difficulty: 'medium' },

        // === NUMBER THEORY ===
        // Prime numbers
        { id: 185, category: 'number-theory', subcategory: 'prime', question: 'Is 7 prime or composite?', answer: 'Prime', difficulty: 'easy' },
        { id: 186, category: 'number-theory', subcategory: 'prime', question: 'Is 11 prime or composite?', answer: 'Prime', difficulty: 'easy' },
        { id: 187, category: 'number-theory', subcategory: 'prime', question: 'Is 13 prime or composite?', answer: 'Prime', difficulty: 'medium' },
        { id: 188, category: 'number-theory', subcategory: 'prime', question: 'What is the smallest prime number?', answer: '2', difficulty: 'medium' },

        // Composite numbers
        { id: 189, category: 'number-theory', subcategory: 'composite', question: 'Is 9 prime or composite?', answer: 'Composite', difficulty: 'easy' },
        { id: 190, category: 'number-theory', subcategory: 'composite', question: 'Is 15 prime or composite?', answer: 'Composite', difficulty: 'easy' },

        // === PERCENTAGES ===
        { id: 191, category: 'percent', subcategory: 'pct-basic', question: '50% of 100 = ?', answer: '50', difficulty: 'easy' },
        { id: 192, category: 'percent', subcategory: 'pct-basic', question: '25% of 100 = ?', answer: '25', difficulty: 'easy' },
        { id: 193, category: 'percent', subcategory: 'pct-basic', question: '10% of 50 = ?', answer: '5', difficulty: 'easy' },
        { id: 194, category: 'percent', subcategory: 'pct-basic', question: '50% of 80 = ?', answer: '40', difficulty: 'medium' },
        { id: 195, category: 'percent', subcategory: 'pct-basic', question: '25% of 40 = ?', answer: '10', difficulty: 'medium' },

        // === WORD PROBLEMS ===
        // Addition word problems
        { id: 196, category: 'word-problems', subcategory: 'wp-add', question: 'Sam has 15 apples. He gets 8 more. How many total?', answer: '23', difficulty: 'easy', isWordProblem: true },
        { id: 197, category: 'word-problems', subcategory: 'wp-add', question: 'There are 24 red balls and 37 blue balls. How many balls in total?', answer: '61', difficulty: 'medium', isWordProblem: true },

        // Subtraction word problems
        { id: 198, category: 'word-problems', subcategory: 'wp-sub', question: 'Lisa had 50 stickers. She gave away 18. How many left?', answer: '32', difficulty: 'easy', isWordProblem: true },
        { id: 199, category: 'word-problems', subcategory: 'wp-sub', question: 'A book has 125 pages. Tom read 48. How many pages left?', answer: '77', difficulty: 'medium', isWordProblem: true },

        // Multiplication word problems
        { id: 200, category: 'word-problems', subcategory: 'wp-mult', question: 'Each box has 6 cookies. How many cookies in 5 boxes?', answer: '30', difficulty: 'easy', isWordProblem: true },
        { id: 201, category: 'word-problems', subcategory: 'wp-mult', question: 'There are 8 rows with 7 chairs each. How many chairs?', answer: '56', difficulty: 'medium', isWordProblem: true },

        // === MORE ADDITION ===
        { id: 202, category: 'addition', subcategory: 'add-single', question: '5 + 7 = ?', answer: '12', difficulty: 'easy' },
        { id: 203, category: 'addition', subcategory: 'add-single', question: '4 + 9 = ?', answer: '13', difficulty: 'easy' },
        { id: 204, category: 'addition', subcategory: 'add-single', question: '6 + 8 = ?', answer: '14', difficulty: 'easy' },
        { id: 205, category: 'addition', subcategory: 'add-two', question: '38 + 47 = ?', answer: '85', difficulty: 'medium' },
        { id: 206, category: 'addition', subcategory: 'add-two', question: '55 + 36 = ?', answer: '91', difficulty: 'medium' },

        // === MORE MULTIPLICATION ===
        { id: 207, category: 'multiplication', subcategory: 'mult-6-10', question: '7 × 6 = ?', answer: '42', difficulty: 'medium' },
        { id: 208, category: 'multiplication', subcategory: 'mult-6-10', question: '8 × 7 = ?', answer: '56', difficulty: 'medium' },
        { id: 209, category: 'multiplication', subcategory: 'mult-6-10', question: '9 × 6 = ?', answer: '54', difficulty: 'medium' },
        { id: 210, category: 'multiplication', subcategory: 'mult-6-10', question: '10 × 8 = ?', answer: '80', difficulty: 'easy' },
    ]
};

// Helper function to get cards by category or subcategory
function getCardsByCategory(categoryId) {
    return FLASHCARD_DATA.cards.filter(card => card.category === categoryId);
}

function getCardsBySubcategory(subcategoryId) {
    return FLASHCARD_DATA.cards.filter(card => card.subcategory === subcategoryId);
}

function getAllCards() {
    return FLASHCARD_DATA.cards;
}

function getCategories() {
    return FLASHCARD_DATA.categories;
}

// Shuffle function using Fisher-Yates algorithm
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FLASHCARD_DATA, getCardsByCategory, getCardsBySubcategory, getAllCards, getCategories, shuffleArray };
}
