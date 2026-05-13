import os
import json
import subprocess
import whisper

class WhisperProcessor:
    def __init__(self, model_name="large-v3"):
        print(f"Initializing Whisper Engine with model: {model_name}...")
        self.model = whisper.load_model(model_name)
        self.power_keywords = [
            "ai", "cinematic", "premium", "documentary", "free", 
            "money", "speed", "20 minutes", "transformation",
            "breakthrough", "secret", "exposed", "millions", "billion"
        ]

    def extract_audio(self, video_path, output_audio="temp_audio.wav"):
        """Extracts audio from video using FFmpeg."""
        print(f"Extracting audio from {video_path}...")
        command = [
            "ffmpeg", "-i", video_path, 
            "-vn", "-acodec", "pcm_s16le", 
            "-ar", "16000", "-ac", "1", 
            output_audio, "-y"
        ]
        subprocess.run(command, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
        return output_audio

    def transcribe(self, audio_path):
        """Transcribes audio with word-level timestamps."""
        print("Starting transcription...")
        result = self.model.transcribe(audio_path, word_timestamps=True)
        return result

    def detect_power_words(self, word_data):
        """Flags power words based on keywords and confidence."""
        word_text = word_data['word'].strip().lower().replace(',', '').replace('.', '')
        is_power = any(keyword in word_text for keyword in self.power_keywords)
        
        # Also flag numbers as power words
        if word_text.isdigit():
            is_power = True
            
        return is_power

    def process_video(self, video_path):
        """Full pipeline from video to timeline JSON."""
        audio_path = self.extract_audio(video_path)
        raw_result = self.transcribe(audio_path)
        
        timeline = []
        for segment in raw_result['segments']:
            for word in segment['words']:
                is_power = self.detect_power_words(word)
                
                timeline_entry = {
                    "word": word['word'].strip(),
                    "start": word['start'],
                    "end": word['end'],
                    "confidence": word.get('probability', 1.0),
                    "power_word": is_power,
                    "visual_event": "PUNCH_IN" if is_power else "FADE_IN",
                    "sfx_trigger": "IMPACT" if is_power else "TICK",
                    "style": "CINEMATIC_POWER" if is_power else "CINEMATIC_NORMAL"
                }
                timeline.append(timeline_entry)
        
        # Cleanup
        if os.path.exists(audio_path):
            os.remove(audio_path)
            
        return {
            "metadata": {
                "source": video_path,
                "model": "whisper-large-v3",
                "total_words": len(timeline)
            },
            "timeline": timeline
        }

if __name__ == "__main__":
    # Example usage (would be called by the Hyperframes orchestrator)
    processor = WhisperProcessor()
    # video_file = "d:/hyperframes/video-to-edit/input.mp4"
    # result = processor.process_video(video_file)
    # print(json.dumps(result, indent=2))
