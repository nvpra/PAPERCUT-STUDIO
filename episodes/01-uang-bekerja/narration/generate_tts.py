import asyncio
import json
import subprocess
import wave
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent
TAKES = ROOT / "voice" / "takes" / "narrator"
VOICE = "id-ID-ArdiNeural"
SCRIPT = json.loads((ROOT / "script.json").read_text(encoding="utf-8"))

async def make_line(line):
    TAKES.mkdir(parents=True, exist_ok=True)
    mp3 = TAKES / (line["id"] + ".mp3")
    wav = TAKES / (line["id"] + ".wav")
    communicate = edge_tts.Communicate(line["text"], VOICE, rate="+0%", boundary="WordBoundary")
    boundaries = []
    with mp3.open("wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000
                duration = chunk["duration"] / 10_000_000
                boundaries.append({"w": chunk["text"], "s": round(max(0, start), 3), "e": round(max(start + 0.04, start + duration), 3)})
    if not mp3.exists() or mp3.stat().st_size < 1000:
        raise RuntimeError("Audio TTS kosong untuk " + line["id"])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "48000", "-ac", "1", str(wav)], check=True)
    if not boundaries:
        with wave.open(str(wav), "rb") as audio:
            duration = audio.getnframes() / audio.getframerate()
        tokens = line["text"].split()
        weights = [max(1, len(token.strip(".,!?;:"))) for token in tokens]
        total = sum(weights)
        cursor = 0.0
        for token, weight in zip(tokens, weights):
            span = duration * weight / total
            boundaries.append({"w": token, "s": round(cursor, 3), "e": round(cursor + span, 3)})
            cursor += span
    return line["id"], str(wav.relative_to(ROOT)), boundaries

async def main():
    results = []
    for line in SCRIPT:
        print("Membuat suara:", line["id"])
        results.append(await make_line(line))
    timing = {"order": [item[0] for item in results], "seg": {item[0]: {"file": item[1], "words": item[2]} for item in results}}
    content = "// generated from Edge TTS word boundaries\nconst VO = " + json.dumps(timing, ensure_ascii=False) + ";\n"
    (ROOT / "timing_narrator.js").write_text(content, encoding="utf-8")
    print("Narasi selesai:", len(results), "baris | voice:", VOICE)

if __name__ == "__main__":
    asyncio.run(main())
