import re
import string

class TextProcessor:
    """Service for processing and normalizing text content"""
    
    def __init__(self):
        # Common abbreviations that shouldn't end sentences
        self.abbreviations = {
            'U.S.', 'U.S.A.', 'U.S.C.', 'CFR', 'FR', 'e.g.', 'i.e.', 'etc.',
            'Inc.', 'Corp.', 'Ltd.', 'LLC', 'Dr.', 'Mr.', 'Ms.', 'Prof.',
            'vs.', 'v.', 'No.', 'Vol.', 'pp.', 'p.', 'ch.', 'sec.', 'subsec.'
        }
    
    def normalize_text(self, text: str) -> str:
        """Normalize text for consistent processing"""
        if not text:
            return ""
        
        # Remove HTML tags
        text = re.sub(r'<[^>]+>', '', text)
        
        # Normalize whitespace
        text = re.sub(r'\s+', ' ', text)
        
        # Remove extra punctuation
        text = re.sub(r'[^\w\s\.\,\;\:\!\?\-\(\)]', '', text)
        
        # Strip leading/trailing whitespace
        text = text.strip()
        
        return text
    
    def count_words(self, text: str) -> int:
        """Count words in normalized text"""
        if not text:
            return 0
        
        # Split on whitespace and filter out empty strings
        words = [word for word in text.split() if word.strip()]
        return len(words)
    
    def count_sentences(self, text: str) -> int:
        """Count sentences using regex with abbreviation handling"""
        if not text:
            return 0
        
        # Create pattern that handles abbreviations
        abbrev_pattern = '|'.join(re.escape(abbr) for abbr in self.abbreviations)
        if abbrev_pattern:
            # Look for sentence endings that aren't followed by abbreviations
            sentence_endings = r'[.!?]'
            # This is a simplified approach - in production you'd want more sophisticated sentence detection
            sentences = re.split(sentence_endings, text)
            return len([s for s in sentences if s.strip()])
        
        # Fallback to simple sentence counting
        return len(re.findall(r'[.!?]+', text))
    
    def count_syllables(self, word: str) -> int:
        """Estimate syllable count for a word"""
        if not word:
            return 0
        
        # Remove punctuation
        word = word.lower().strip(string.punctuation)
        
        # Simple syllable estimation
        vowels = 'aeiouy'
        syllable_count = 0
        prev_was_vowel = False
        
        for char in word:
            is_vowel = char in vowels
            if is_vowel and not prev_was_vowel:
                syllable_count += 1
            prev_was_vowel = is_vowel
        
        # Handle silent 'e'
        if word.endswith('e') and syllable_count > 1:
            syllable_count -= 1
        
        # Ensure at least one syllable
        return max(1, syllable_count)
    
    def calculate_flesch_kincaid(self, text: str) -> float:
        """Calculate Flesch-Kincaid readability score"""
        if not text:
            return 0.0
        
        words = text.split()
        word_count = len(words)
        
        if word_count == 0:
            return 0.0
        
        sentence_count = self.count_sentences(text)
        if sentence_count == 0:
            return 0.0
        
        # Calculate total syllables
        total_syllables = sum(self.count_syllables(word) for word in words)
        
        # Flesch-Kincaid formula
        # FK = 0.39 * (total_words / total_sentences) + 11.8 * (total_syllables / total_words) - 15.59
        avg_sentence_length = word_count / sentence_count
        avg_syllables_per_word = total_syllables / word_count
        
        fk_score = 0.39 * avg_sentence_length + 11.8 * avg_syllables_per_word - 15.59
        
        return round(fk_score, 2)
    
    def detect_passive_voice(self, text: str) -> int:
        """Detect passive voice constructions (simplified heuristic)"""
        if not text:
            return 0
        
        # Simple passive voice detection using "be" + past participle pattern
        passive_patterns = [
            r'\b(am|is|are|was|were|be|been|being)\s+\w+ed\b',
            r'\b(am|is|are|was|were|be|been|being)\s+\w+en\b',
            r'\b(am|is|are|was|were|be|been|being)\s+\w+[^a-z]+\b'
        ]
        
        passive_count = 0
        for pattern in passive_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            passive_count += len(matches)
        
        return passive_count
    
    def calculate_complexity_score(self, text: str) -> float:
        """Calculate a custom complexity score based on various factors"""
        if not text:
            return 0.0
        
        words = text.split()
        word_count = len(words)
        
        if word_count == 0:
            return 0.0
        
        # Factors for complexity
        avg_word_length = sum(len(word) for word in words) / word_count
        sentence_count = self.count_sentences(text)
        avg_sentence_length = word_count / sentence_count if sentence_count > 0 else 0
        
        # Passive voice ratio
        passive_count = self.detect_passive_voice(text)
        passive_ratio = passive_count / word_count if word_count > 0 else 0
        
        # Complex word ratio (words with 3+ syllables)
        complex_words = sum(1 for word in words if self.count_syllables(word) >= 3)
        complex_ratio = complex_words / word_count if word_count > 0 else 0
        
        # Calculate composite complexity score
        complexity_score = (
            (avg_word_length / 10) * 0.3 +
            (avg_sentence_length / 20) * 0.3 +
            passive_ratio * 0.2 +
            complex_ratio * 0.2
        ) * 100
        
        return round(complexity_score, 2)
