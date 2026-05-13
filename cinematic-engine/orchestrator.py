import json
import os
from whisper_processor import WhisperProcessor
from sfx_engine import SFXEngine

class CinematicOrchestrator:
    def __init__(self):
        self.whisper = WhisperProcessor()
        self.sfx = SFXEngine()

    def create_documentary_timeline(self, video_path):
        """Orchestrates the entire post-production pipeline."""
        print(f"--- STARTING CINEMATIC PIPELINE: {video_path} ---")
        
        # 1. Transcription & Intelligence
        timeline_data = self.whisper.process_video(video_path)
        
        # 2. SFX & Emotional Enrichment
        enriched_timeline = self.sfx.enrich_timeline(timeline_data)
        
        # 3. Retention Engineering: Detect gaps and inject motion triggers
        enriched_timeline = self.apply_retention_logic(enriched_timeline)
        
        # 4. Documentary Mode Specific Adjustments
        enriched_timeline['metadata']['documentary_mode'] = True
        enriched_timeline['metadata']['global_atmosphere'] = "volumetric_dust_particles"
        
        # 4. Save to Hyperframes format
        output_path = "d:/hyperframes/ai-video-studio/hyperframes.json"
        with open(output_path, 'w') as f:
            json.dump(enriched_timeline, f, indent=4)
            
        print(f"--- PIPELINE COMPLETE: Saved to {output_path} ---")
        return enriched_timeline

    def apply_retention_logic(self, data):
        """Ensures visual/audio events occur at least every 1.5 seconds."""
        timeline = data['timeline']
        new_events = []
        
        for i in range(len(timeline) - 1):
            current_end = timeline[i]['end']
            next_start = timeline[i+1]['start']
            gap = next_start - current_end
            
            if gap > 1.2: # Retention threshold
                # Inject a 'B-ROLL_SHIFT' or 'GLOW_SURGE' event in the gap
                retention_trigger = {
                    "word": "", # No text
                    "start": current_end + (gap/2),
                    "end": next_start,
                    "visual_event": "RETENTION_SHIFT",
                    "sfx_trigger": "SPATIAL_SWEEP",
                    "style": "GAP_FILL"
                }
                new_events.append(retention_trigger)
        
        data['timeline'].extend(new_events)
        data['timeline'].sort(key=lambda x: x['start'])
        return data

if __name__ == "__main__":
    orchestrator = CinematicOrchestrator()
    # input_video = "d:/hyperframes/video-to-edit/demo.mp4"
    # orchestrator.create_documentary_timeline(input_video)
