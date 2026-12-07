#!/usr/bin/env python3
"""Hava durumu katmanlı (weather.js) story HTML'ini müzikli videoya çevirir.
Kullanım: python3 make_weather_video.py <story.html> <muzik.mp3> <cikti.mp4> [--jpg cikti.jpg] [--still 1.2]
- weather.js animasyonları 8 sn'lik kusursuz döngüdür: 8 sn x 25 kare render edilir,
  video süresi = min(parça süresi, 20) sn olacak şekilde döngülenir (1080x1920, H.264+AAC).
- --jpg: döngünün --still saniyesindeki kareyi kalite 90 JPEG olarak da kaydeder (yedek görsel).
- Taşma kontrolü için [scrollHeight, clientHeight] yazdırır.
"""
import sys, os, subprocess, tempfile, shutil, argparse
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('html'); ap.add_argument('mp3'); ap.add_argument('mp4')
ap.add_argument('--jpg'); ap.add_argument('--still', type=float, default=1.2)
ap.add_argument('--loop', type=float, default=8.0); ap.add_argument('--fps', type=int, default=25)
a = ap.parse_args()

trk = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.mp3]).strip())
dur = round(min(trk, 20.0), 2)
tmp = tempfile.mkdtemp()
n = int(round(a.loop * a.fps))
SEEK = "t=>{for(const an of document.getAnimations()){an.pause();an.currentTime=t}}"
with sync_playwright() as p:
    exe = '/usr/bin/google-chrome'
    b = p.chromium.launch(executable_path=exe) if os.path.exists(exe) else p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + os.path.abspath(a.html)); pg.wait_for_timeout(800)
    pg.evaluate('document.fonts.ready')
    print(pg.evaluate("()=>{const w=document.querySelector('.wrap');return [w.scrollHeight,w.clientHeight]}"))
    for i in range(n):
        pg.evaluate(SEEK, i * 1000.0 / a.fps)
        pg.screenshot(path=f'{tmp}/f{i:04d}.png')
    if a.jpg:
        pg.evaluate(SEEK, a.still * 1000.0)
        pg.screenshot(path=f'{tmp}/still.png')
    b.close()
if a.jpg:
    from PIL import Image
    Image.open(f'{tmp}/still.png').convert('RGB').save(a.jpg, quality=90)
fo = max(dur - 1.5, 0)
subprocess.check_call(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
    '-stream_loop', '-1', '-framerate', str(a.fps), '-i', f'{tmp}/f%04d.png', '-i', a.mp3, '-t', str(dur),
    '-vf', 'scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-r', str(a.fps),
    '-af', f'afade=t=in:st=0:d=0.5,afade=t=out:st={fo}:d=1.5,loudnorm=I=-16:TP=-1.5:LRA=11',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart', '-shortest', a.mp4])
shutil.rmtree(tmp)
print(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size', '-of', 'default=nw=1', a.mp4]).decode())
