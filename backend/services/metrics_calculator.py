import re
from typing import List, Dict, Any
from services.text_processor import TextProcessor

class MetricsCalculator:
    """Service for calculating regulatory metrics"""
    
    def __init__(self):
        self.text_processor = TextProcessor()
    
    def calculate_rci(self, total_word_count: int, section_checksums: List[str]) -> float:
        """
        Calculate Regulatory Complexity Index (RCI)
        
        RCI combines multiple factors:
        - Total word count (normalized)
        - Number of sections (complexity indicator)
        - Text complexity scores
        """
        if total_word_count == 0:
            return 0.0
        
        # Base complexity from word count (logarithmic scale)
        word_complexity = min(100, (total_word_count / 1000) * 10)
        
        # Section density factor
        section_count = len(section_checksums)
        section_density = min(50, section_count * 2) if section_count > 0 else 0
        
        # Calculate base RCI
        base_rci = (word_complexity + section_density) / 2
        
        # Normalize to 0-100 scale
        rci = min(100, max(0, base_rci))
        
        return round(rci, 2)
    
    def calculate_word_count_analysis(self, sections_data: List[Dict[str, Any]]) -> Dict[str, int]:
        """Calculate Word Count Analysis metrics"""
        total_words = 0
        section_counts = {}
        
        for section in sections_data:
            word_count = section.get('word_count', 0)
            total_words += word_count
            
            part = section.get('part', 'Unknown')
            section_counts[part] = section_counts.get(part, 0) + 1
        
        return {
            'total_words': total_words,
            'total_sections': len(sections_data),
            'sections_by_part': section_counts
        }
    
    def calculate_change_velocity(self, current_date, previous_date) -> int:
        """Calculate change velocity in days"""
        if not current_date or not previous_date:
            return 0
        
        delta = current_date - previous_date
        return delta.days
    
    def calculate_ibr_density(self, text: str) -> float:
        """Calculate Incorporation-by-Reference density (mentions per 1000 words)"""
        if not text:
            return 0.0
        
        # Look for IBR patterns
        ibr_patterns = [
            r'\bincorporated by reference\b',
            r'\bIBR\b',
            r'\bincorporates by reference\b',
            r'\breferences incorporated\b'
        ]
        
        ibr_count = 0
        for pattern in ibr_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            ibr_count += len(matches)
        
        word_count = self.text_processor.count_words(text)
        if word_count == 0:
            return 0.0
        
        # Calculate density per 1000 words
        density = (ibr_count / word_count) * 1000
        return round(density, 2)
    
    def calculate_section_complexity(self, text: str) -> Dict[str, float]:
        """Calculate complexity metrics for a section"""
        if not text:
            return {
                'flesch_kincaid': 0.0,
                'complexity_score': 0.0,
                'passive_voice_ratio': 0.0,
                'avg_sentence_length': 0.0
            }
        
        # Flesch-Kincaid readability
        fk_score = self.text_processor.calculate_flesch_kincaid(text)
        
        # Custom complexity score
        complexity_score = self.text_processor.calculate_complexity_score(text)
        
        # Passive voice ratio
        passive_count = self.text_processor.detect_passive_voice(text)
        word_count = self.text_processor.count_words(text)
        passive_ratio = passive_count / word_count if word_count > 0 else 0
        
        # Average sentence length
        sentence_count = self.text_processor.count_sentences(text)
        avg_sentence_length = word_count / sentence_count if sentence_count > 0 else 0
        
        return {
            'flesch_kincaid': fk_score,
            'complexity_score': complexity_score,
            'passive_voice_ratio': round(passive_ratio, 3),
            'avg_sentence_length': round(avg_sentence_length, 1)
        }
    
    def calculate_agency_metrics(self, agency_data: Dict[str, Any]) -> Dict[str, Any]:
        """Calculate comprehensive metrics for an agency"""
        sections = agency_data.get('sections', [])
        
        # Basic counts
        total_words = sum(section.get('word_count', 0) for section in sections)
        total_sections = len(sections)
        
        # Calculate RCI
        section_checksums = [section.get('checksum', '') for section in sections]
        rci = self.calculate_rci(total_words, section_checksums)
        
        # Calculate complexity metrics
        complexity_scores = []
        for section in sections:
            text = section.get('normalized_text', '')
            if text:
                complexity = self.calculate_section_complexity(text)
                complexity_scores.append(complexity)
        
        # Aggregate complexity metrics
        avg_fk_score = sum(c['flesch_kincaid'] for c in complexity_scores) / len(complexity_scores) if complexity_scores else 0
        avg_complexity = sum(c['complexity_score'] for c in complexity_scores) / len(complexity_scores) if complexity_scores else 0
        avg_passive_ratio = sum(c['passive_voice_ratio'] for c in complexity_scores) / len(complexity_scores) if complexity_scores else 0
        
        return {
            'total_words': total_words,
            'total_sections': total_sections,
            'rci': rci,
            'avg_flesch_kincaid': round(avg_fk_score, 2),
            'avg_complexity_score': round(avg_complexity, 2),
            'avg_passive_voice_ratio': round(avg_passive_ratio, 3),
            'sections_analyzed': len(complexity_scores)
        }
    
    def calculate_change_deltas(self, current_data: Dict[str, Any], previous_data: Dict[str, Any]) -> Dict[str, int]:
        """Calculate change deltas between two snapshots"""
        current_words = current_data.get('total_words', 0)
        previous_words = previous_data.get('total_words', 0)
        
        # Simple word count delta
        word_delta = current_words - previous_words
        
        # For more sophisticated change tracking, you'd compare individual sections
        # and calculate added, removed, and modified words
        
        return {
            'words_added': max(0, word_delta) if word_delta > 0 else 0,
            'words_removed': abs(word_delta) if word_delta < 0 else 0,
            'words_modified': 0,  # Would require section-by-section comparison
            'net_change': word_delta
        }
