import json

class SFXEngine:
    def __init__(self):
        # Semantic mapping of words/themes to SFX categories
        self.semantic_map = {
            "ai": "futuristic_glitch",
            "future": "futuristic_glitch",
            "money": "metallic_shimmer",
            "dollar": "metallic_shimmer",
            "cash": "metallic_shimmer",
            "speed": "fast_whoosh",
            "fast": "fast_whoosh",
            "cinematic": "deep_impact",
            "premium": "elegant_chime",
            "documentary": "orchestral_hit",
            "breakthrough": "cinematic_riser",
            "secret": "whispering_wind",
            "exposed": "glass_shatter",
            "millions": "crowd_roar_subtle",
            "billion": "crowd_roar_subtle"
        }
        
        self.default_triggers = {
            "power_word": "cinematic_impact",
            "transition": "spatial_whoosh",
            "caption": "subtle_tick"
        }

    def enrich_timeline(self, timeline_data):
        """Adds contextual SFX triggers to the existing timeline."""
        for entry in timeline_data['timeline']:
            word = entry['word'].lower().replace(',', '').replace('.', '')
            
            # Check for semantic matches
            if word in self.semantic_map:
                entry['contextual_sfx'] = self.semantic_map[word]
            
            # Add secondary sfx for power words if not already set
            if entry.get('power_word') and 'contextual_sfx' not in entry:
                entry['contextual_sfx'] = self.default_triggers['power_word']
                
            # Logic for audio-reactivity intensity
            entry['audio_reactivity'] = {
                "bass_pulse": 0.8 if entry.get('power_word') else 0.2,
                "shake_intensity": 5 if entry.get('power_word') else 0,
                "glow_pulse": 1.5 if entry.get('power_word') else 1.0
            }
            
        return timeline_data

if __name__ == "__main__":
    # Example integration
    engine = SFXEngine()
    # timeline = json.load(open("timeline.json"))
    # enriched = engine.enrich_timeline(timeline)
    # print(json.dumps(enriched, indent=2))
