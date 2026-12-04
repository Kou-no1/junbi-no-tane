#!/usr/bin/env python3
"""Record actual app states with Playwright and produce a narrated, captioned MP4."""
from pathlib import Path
import json, subprocess, time, urllib.request, urllib.parse, wave, math, os, shutil, threading, http.server
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"guide"; TMP=ROOT/".guide-build"; TMP.mkdir(exist_ok=True)
SCENES=json.loads((OUT/"scenes.js").read_text(encoding="utf-8").split("=",1)[1].strip().rstrip(";"))
BASE=os.getenv("VOICEVOX_URL","http://127.0.0.1:50021")
FONT="/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
BOLD="/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
def font(size,bold=False):return ImageFont.truetype(BOLD if bold else FONT,size,index=0)
def api(path,params=None,body=None,timeout=90):
    url=BASE+path+("?" + urllib.parse.urlencode(params) if params else "")
    req=urllib.request.Request(url,data=(json.dumps(body).encode() if body is not None else b"") if params or body is not None else None,headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req,timeout=timeout) as r:return r.read()
def command(*args):subprocess.run([str(a) for a in args],check=True)
def wrap(text,draw,ft,maxw):
    rows=[]; row=""
    for c in text:
        if row and draw.textlength(row+c,font=ft)>maxw: rows.append(row);row=c
        else:row+=c
    return rows+[row]
def frame(im,scene,i):
    canvas=Image.new("RGB",(1280,720),"#edf2f4");d=ImageDraw.Draw(canvas)
    d.rectangle((0,0,1280,64),fill="#203946")
    d.text((30,16),scene["chapter"],font=font(29,True),fill="white")
    d.text((1250,24),f"{i+1:02d} / {len(SCENES):02d}",font=font(20),fill="white",anchor="ra")
    im=im.convert("RGB");im.thumbnail((1216,532),Image.Resampling.LANCZOS)
    x=(1280-im.width)//2;y=73+(532-im.height)//2
    d.rounded_rectangle((x-3,y-3,x+im.width+3,y+im.height+3),radius=5,fill="#a8b7bd")
    canvas.paste(im,(x,y))
    d.rectangle((0,615,1280,720),fill="#192c36")
    ft=font(30,True);lines=wrap(scene["caption"],d,ft,1200)
    for j,line in enumerate(lines):d.text((640,629+j*39),line,font=ft,fill="white",anchor="ma")
    return canvas
def timestamp(sec):
    ms=round(sec*1000);h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000);return f"{h:02}:{m:02}:{s:02}.{ms:03}"
def main():
    speakers=json.loads(api("/speakers"))
    voice=next((s for s in speakers if s["name"]=="東北ずん子"),None)
    if not voice:raise RuntimeError("VOICEVOX 東北ずん子が利用できません")
    style=next((s for s in voice["styles"] if s["name"]=="ノーマル" and s.get("type","talk")=="talk"),None) or next(s for s in voice["styles"] if s.get("type","talk")=="talk")
    sid=style["id"];print("VOICEVOX:",voice["name"],style["name"],sid,flush=True)
    os.chdir(ROOT);server=http.server.ThreadingHTTPServer(("127.0.0.1",8765),http.server.SimpleHTTPRequestHandler)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    segments=[];vtt=["WEBVTT",""];elapsed=0
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=["--no-sandbox"])
        page=browser.new_page(viewport={"width":1280,"height":800},device_scale_factor=1,locale="ja-JP",timezone_id="Asia/Tokyo")
        page.on("dialog",lambda dlg:dlg.accept())
        page.goto("http://127.0.0.1:8765/?guide-demo=1",wait_until="domcontentloaded");page.wait_for_selector(".cards")
        page.add_script_tag(path=str(OUT/"runner.js"))
        page.evaluate("document.fonts.ready");page.wait_for_timeout(400)
        for i,scene in enumerate(SCENES):
            print(f'{i+1}/{len(SCENES)} {scene["chapter"]}',flush=True)
            page.evaluate("(a)=>runJunbiGuideAction(document,a)",scene["action"])
            page.evaluate("(s)=>focusJunbiGuideTarget(document,s)",scene["focus"])
            page.wait_for_timeout(250)
            shot=TMP/f"{i:02}.png";page.screenshot(path=str(shot),animations="disabled")
            with Image.open(shot) as im:frame(im,scene,i).save(shot)
            query=json.loads(api("/audio_query",{"speaker":sid,"text":scene["voice"]}))
            query["speedScale"]=0.95;query["prePhonemeLength"]=0.18;query["postPhonemeLength"]=0.30
            wav=TMP/f"{i:02}.wav";wav.write_bytes(api("/synthesis",{"speaker":sid},query,timeout=240))
            with wave.open(str(wav)) as w:duration=w.getnframes()/w.getframerate()
            length=math.ceil((duration+0.85)*30)/30
            clip=TMP/f"{i:02}.mp4"
            command("ffmpeg","-hide_banner","-loglevel","error","-y","-loop","1","-framerate","30","-i",shot,"-i",wav,"-af","apad","-t",f"{length:.3f}","-vf","format=yuv420p","-c:v","libx264","-preset","veryfast","-crf","20","-c:a","aac","-b:a","128k","-ar","48000","-ac","2","-movflags","+faststart",clip)
            segments.append(clip);vtt.extend([f"{timestamp(elapsed)} --> {timestamp(elapsed+length)}",scene["caption"],""]);elapsed+=length
        browser.close()
    server.shutdown()
    # Final credits are built into the movie (not only the webpage).
    credits=Image.new("RGB",(1280,720),"#203946");d=ImageDraw.Draw(credits)
    d.text((640,225),"じゅんびのたね",font=font(52,True),fill="white",anchor="mm")
    d.text((640,315),"みて、わかる。じぶんで、できる。",font=font(31),fill="white",anchor="mm")
    d.text((640,480),"音声：VOICEVOX:東北ずん子",font=font(27),fill="white",anchor="mm")
    d.text((640,525),"制作：まなびたね",font=font(23),fill="white",anchor="mm")
    credit=TMP/"credit.png";credits.save(credit);end=TMP/"credit.mp4"
    command("ffmpeg","-hide_banner","-loglevel","error","-y","-loop","1","-framerate","30","-i",credit,"-f","lavfi","-i","anullsrc=r=48000:cl=stereo","-t","3","-vf","format=yuv420p","-c:v","libx264","-preset","veryfast","-crf","20","-c:a","aac","-b:a","128k","-ar","48000","-ac","2",end)
    segments.append(end)
    concat=TMP/"concat.txt";concat.write_text("\n".join("file '"+str(x)+"'" for x in segments)+"\n")
    movie=OUT/"junbi-guide.mp4"
    command("ffmpeg","-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",concat,"-c","copy","-movflags","+faststart",movie)
    (OUT/"junbi-guide.vtt").write_text("\n".join(vtt),encoding="utf-8")
    probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(movie)]))
    assert {"audio","video"}.issubset({s["codec_type"] for s in probe["streams"]})
    assert float(probe["format"]["duration"])>60
    print("Verified audio and video streams:",probe["format"]["duration"],"seconds;",movie.stat().st_size,"bytes")
if __name__=="__main__":main()
