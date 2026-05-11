---
name: veo3-instagram-prompter
description: >
  Use this skill whenever the user provides a script, narration, or written content
  intended for an Instagram video (Reel, Story, or Short) and wants it broken into
  timed clip prompts for Google Veo 3.1 Lite (or any Veo / Flow Labs model). Triggers on
  phrases like: "generate prompts for my reel", "break my script into clips",
  "make Veo prompts from this script", "create JSON for my Instagram video",
  "flow labs prompt for my video", or whenever the user pastes a script and mentions
  video generation, clips, or footage. Always use this skill — even if the user just says
  "here is my script, make clips" without mentioning Veo or JSON explicitly.
---

# Veo 3.1 Instagram Script-to-Prompt Skill

Convert any Instagram video script into a ready-to-paste **JSON prompt array** for
Google Veo 3.1 Lite (via Google Flow Labs), plus an optional storyboard summary and
timing table.

---

## User Defaults (pre-configured)

These defaults apply unless the user overrides them in their request:

| Setting | Default |
|---|---|
| **Video type** | Educational / Explainer, Motivational / Storytelling, Product / Brand Promo |
| **Presenter style** | Real human – talking head |
| **Language / accent** | English – Indian accent |
| **Gender** | Neutral – let script decide |
| **Background** | Match the script context dynamically |
| **Gesture level** | Moderate – slow deliberate hand movements |
| **Aspect ratio** | Portrait 9:16 (Reels / Stories) |
| **Clip duration** | 8 seconds per clip (hard limit for Veo 3.1 Lite) |
| **Speech rate** | Normal calm delivery (~2.2 words/second = ~17–18 words per 8-second clip) |
| **Extras in every prompt** | Camera direction, lighting notes, emotional tone |

---

## Step 1 — Word Budget Calculation

At **normal calm speech (~2.2 words/second)**:
- 8 seconds = **~17–18 spoken words maximum**
- Never exceed 18 words of dialogue per clip
- Short punchy sentences land better than long compound sentences
- If a sentence exceeds 18 words, split it across two clips at a natural pause

---

## Step 2 — Script Segmentation Rules

1. Read the full script once to understand topic, tone, and arc.
2. Split at **natural speech pauses**: end of sentence, comma with pause, topic shift.
3. Each segment must have **≤ 18 spoken words**.
4. Number segments sequentially: `clip_01`, `clip_02`, etc.
5. Keep the **hook** (first clip) punchy — ideally ≤ 12 words.
6. The **final clip** should be a call-to-action or landing statement.

---

## Step 3 — Build Each Veo 3.1 Prompt

For every clip, construct a prompt with these fields:

```
clip_id          → "clip_01", "clip_02", …
duration_seconds → always 8
spoken_text      → exact words the presenter says (≤ 18 words)
word_count       → integer
presenter        → gender + apparent age range + brief physical descriptor
speech_style     → "calm, clear, measured Indian English accent, natural pauses"
gesture          → one controlled gesture only (see Gesture Library below)
camera           → shot type + angle
lighting         → lighting style matching context
background       → dynamic or described environment
emotional_tone   → single word or short phrase
aspect_ratio     → "9:16 vertical"
veo_prompt       → THE FINAL ASSEMBLED PROMPT STRING (ready to paste into Veo)
```

### Gesture Library (moderate / controlled)

Use only one gesture per clip. Choose based on content:

| Gesture Code | Description | Use when |
|---|---|---|
| `open_palm_chest` | One open palm raised to chest height, still | Stating a fact |
| `gentle_point_forward` | Index finger points slightly toward camera, low energy | Directing attention |
| `both_hands_open_low` | Both hands open, resting at waist, slight expansion | Explaining scale/importance |
| `single_hand_count` | One hand counts on fingers slowly | Listing items |
| `head_nod_slow` | Subtle nod while speaking, no hand movement | Agreement / affirmation |
| `hand_to_heart` | One hand rests lightly on chest | Emotional / personal moment |
| `lateral_open_sweep` | One hand slow lateral sweep at chest height | Transitioning or summarising |
| `still_composed` | No hand movement, composed posture, soft eye contact | Closing / CTA |

---

## Step 4 — Assemble the veo_prompt String

The `veo_prompt` field is what gets pasted directly into Veo 3.1 Lite. Format:

```
A [shot_type] of a [presenter_description] standing/sitting [background_description].
Lighting: [lighting_note]. The presenter speaks directly to camera in a calm, measured
Indian English accent, saying: "[spoken_text]". Gesture: [gesture_description].
Emotional tone: [tone]. Vertical 9:16 portrait frame. Cinematic, natural, realistic.
No jump cuts. 8 seconds.
```

**Shot type rotation** (vary across clips to avoid monotony):
- `clip_01` → Medium close-up (chest to top of head)
- `clip_02` → Medium shot (waist to top of head)
- `clip_03` → Close-up (shoulders to top of head)
- Alternate between these three throughout; use close-up for emotional peaks

**Lighting presets by context:**
- Studio / indoor → "soft diffused key light from front-left, subtle fill, dark or gradient background"
- Outdoor → "natural golden-hour side light, slight lens warmth"
- Office → "warm overhead practical light, window bounce"
- Abstract / AI world → "dramatic rim lighting, deep shadows, ethereal glow"
- Dynamic (script-matched) → infer from topic (e.g., finance = cool clean light; wellness = warm soft light)

---

## Step 5 — Output Format

Always deliver **all three** outputs (user's chosen default = full package):

### A) JSON Prompt Array
```json
{
  "video_title": "<inferred from script>",
  "total_clips": <n>,
  "clip_duration_seconds": 8,
  "aspect_ratio": "9:16",
  "clips": [
    {
      "clip_id": "clip_01",
      "duration_seconds": 8,
      "spoken_text": "...",
      "word_count": 14,
      "presenter": "...",
      "speech_style": "calm, clear, measured Indian English accent, natural pauses",
      "gesture": "...",
      "camera": "...",
      "lighting": "...",
      "background": "...",
      "emotional_tone": "...",
      "aspect_ratio": "9:16 vertical",
      "veo_prompt": "..."
    }
  ]
}
```

### B) Plain-Text Storyboard Summary
One line per clip:
```
[clip_01 | 0:00–0:08] "Spoken text here." | Medium close-up | Calm | open_palm_chest
[clip_02 | 0:08–0:16] "Spoken text here." | Medium shot | Curious | gentle_point_forward
…
```

### C) Word Count & Timing Table

| Clip | Start | End | Words | Fits 8s? |
|---|---|---|---|---|
| clip_01 | 0:00 | 0:08 | 14 | ✅ |
| clip_02 | 0:08 | 0:16 | 17 | ✅ |

Flag any clip where `word_count > 18` with ⚠️ and suggest a split.

---

## Step 6 — Quality Checks Before Output

Run these checks silently before writing output:

- [ ] No clip exceeds 18 words
- [ ] Each clip's `spoken_text` is a complete, natural-sounding sentence or phrase
- [ ] No two adjacent clips use the same gesture code
- [ ] No two adjacent clips use the same shot type
- [ ] The hook (clip_01) is ≤ 12 words and immediately attention-grabbing
- [ ] The final clip ends with a CTA, question, or strong closing statement
- [ ] `veo_prompt` strings are self-contained (Veo has no memory between clips)
- [ ] All clip IDs are zero-padded (`clip_01` not `clip_1`)

---

## Edge Cases

**Script is very short (< 5 clips):** Still follow all rules. Don't pad artificially.

**Script has bullet points / headers:** Treat each bullet as a potential clip segment.
Rewrite headers as spoken phrases naturally.

**Script is in Hindi or Hinglish:** Switch `speech_style` to match.
For Hinglish: `"conversational Hinglish, natural code-switching, calm delivery"`

**User specifies a different presenter gender:** Override the neutral default in
`presenter` field for all clips.

**User wants a different gesture intensity:** Replace gesture codes with the appropriate
tier:
- Zero: always use `still_composed`
- Minimal: only `head_nod_slow` or `open_palm_chest`
- Expressive: add `lateral_open_sweep` and `both_hands_open_low` more freely

**User gives a script longer than 10 clips:** Deliver all clips. Mention total estimated
video duration at the top: `Total estimated duration: ~Xs (~N clips × 8s)`.

---

## Example — Single Clip (for reference)

**Input script sentence:** "Most people waste their mornings doing the wrong things."

**Output:**
```json
{
  "clip_id": "clip_01",
  "duration_seconds": 8,
  "spoken_text": "Most people waste their mornings doing the wrong things.",
  "word_count": 10,
  "presenter": "Neutral-presenting person, late 20s to mid 30s, clean professional appearance",
  "speech_style": "calm, clear, measured Indian English accent, natural pauses",
  "gesture": "gentle_point_forward — index finger points slightly toward camera at low energy",
  "camera": "Medium close-up, eye-level, slight centre frame",
  "lighting": "soft diffused key light from front-left, subtle fill, deep gradient background",
  "background": "Minimal dark studio background with soft bokeh depth",
  "emotional_tone": "Confident, direct",
  "aspect_ratio": "9:16 vertical",
  "veo_prompt": "A medium close-up of a neutral-presenting person in their late 20s to mid 30s, clean professional appearance, standing against a minimal dark studio background with soft bokeh depth. Lighting: soft diffused key light from front-left, subtle fill. The presenter speaks directly to camera in a calm, measured Indian English accent, saying: 'Most people waste their mornings doing the wrong things.' Gesture: index finger points slightly toward camera at low energy, hand at chest height. Emotional tone: confident, direct. Vertical 9:16 portrait frame. Cinematic, natural, realistic. No jump cuts. 8 seconds."
}
```
