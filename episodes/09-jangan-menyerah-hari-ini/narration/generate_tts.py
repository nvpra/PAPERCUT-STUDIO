import asyncio,json,subprocess
from pathlib import Path
import edge_tts
ROOT=Path(__file__).resolve().parent
TAKES=ROOT/"voice"/"takes"/"narrator"
VOICE="id-ID-ArdiNeural"
SCRIPT=json.loads((ROOT/"script.json").read_text(encoding="utf-8"))
async def make_line(line):
 TAKES.mkdir(parents=True,exist_ok=True)
 mp3=TAKES/(line["id"]+".mp3"); wav=TAKES/(line["id"]+".wav"); boundaries=[]
 communicate=edge_tts.Communicate(line["text"],VOICE,rate="-3%",boundary="WordBoundary")
 with mp3.open("wb") as f:
  async for chunk in communicate.stream():
   if chunk["type"]=="audio": f.write(chunk["data"])
   elif chunk["type"]=="WordBoundary":
    start=chunk["offset"]/10_000_000; duration=chunk["duration"]/10_000_000
    boundaries.append({"w":chunk["text"],"s":round(max(0,start),3),"e":round(max(start+0.04,start+duration),3)})
 if not mp3.exists() or mp3.stat().st_size<1000: raise RuntimeError("Audio TTS kosong: "+line["id"])
 subprocess.run(["ffmpeg","-v","error","-y","-i",str(mp3),"-ar","48000","-ac","1",str(wav)],check=True)
 if not boundaries: raise RuntimeError("Timing kata tidak tersedia: "+line["id"])
 return line["id"],str(wav.relative_to(ROOT)),boundaries
async def main():
 results=[]
 for line in SCRIPT:
  print("Membuat suara:",line["id"])
  results.append(await make_line(line))
 timing={"order":[x[0] for x in results],"seg":{x[0]:{"file":x[1],"words":x[2]} for x in results}}
 (ROOT/"timing_narrator.js").write_text("// generated from Edge TTS word boundaries\nconst VO = "+json.dumps(timing,ensure_ascii=False)+";\n",encoding="utf-8")
 print("Narasi selesai:",len(results),"baris | voice:",VOICE)
if __name__=="__main__": asyncio.run(main())
