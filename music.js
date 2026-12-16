/* music.js - Legend of Slime Integrated Tool BGM & Playlist Player */
(function(){
  const INIT_BGM_SRC = '亡き世界の子守歌.mp3';
  const INIT_BGM_TITLE = '亡き世界の子守歌';
  const M_KEY = 'slime_music_v5';

  let tracks = [{ id: 'init_bgm', type: 'audio', title: INIT_BGM_TITLE, src: INIT_BGM_SRC }];
  let curIdx = 0;
  let isPlaying = false;
  let cachedBlobUrl = null;
  let preloadPromise = null;
  const audioEl = new Audio();
  audioEl.preload = 'auto';
  let ytPlayer = null;
  let ytReady = false;
  let pendingYtId = null;

  function preloadDefaultAudio(){
    if(cachedBlobUrl) return Promise.resolve(cachedBlobUrl);
    if(preloadPromise) return preloadPromise;
    preloadPromise = fetch(INIT_BGM_SRC)
      .then(r => { if(!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); })
      .then(b => {
        const audioBlob = new Blob([b], { type: b.type || 'audio/mp4' });
        cachedBlobUrl = URL.createObjectURL(audioBlob);
        return cachedBlobUrl;
      })
      .catch(() => null);
    return preloadPromise;
  }

  function loadMusicState(){
    try{
      const saved = JSON.parse(localStorage.getItem(M_KEY));
      if(saved && Array.isArray(saved.tracks) && saved.tracks.length){
        const others = saved.tracks.filter(t => t && t.id !== 'init_bgm');
        tracks = [{ id: 'init_bgm', type: 'audio', title: INIT_BGM_TITLE, src: INIT_BGM_SRC }, ...others];
        curIdx = Math.min(saved.curIdx || 0, tracks.length - 1);
      }
    }catch(e){}
  }

  function saveMusicState(){
    try{ localStorage.setItem(M_KEY, JSON.stringify({ tracks, curIdx })); }catch(e){}
  }

  function injectUI(){
    const style = document.createElement('style');
    style.textContent = `
      #music-bar{position:fixed;left:0;right:0;bottom:0;background:rgba(11,14,20,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(52,211,153,.35);padding:8px 14px 10px;z-index:9990;box-shadow:0 -4px 20px rgba(0,0,0,.55)}
      #music-bar.hide{display:none!important}
      .mb-inner{max-width:480px;margin:auto}
      .mb-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px}
      .mb-title{font-size:12px;font-weight:700;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;letter-spacing:.02em}
      .mb-ctrls{display:flex;align-items:center;gap:5px}
      .mb-btn{background:var(--surface2);color:var(--text);border:1px solid var(--border-hi);border-radius:6px;padding:4px 9px;font-size:11.5px;font-family:monospace;font-weight:700;cursor:pointer;line-height:1.3}
      .mb-btn:hover{border-color:#34d399;color:#34d399}
      .mb-btn.play{background:#10b981;color:#052e16;border-color:#34d399;min-width:34px}
      .mb-seek-row{display:flex;align-items:center;gap:8px;font-size:10.5px;font-family:monospace;color:#94a3b8}
      #mb-seek{flex:1;-webkit-appearance:none;appearance:none;height:4px;background:#1e2533;border-radius:99px;outline:none;padding:0;border:none}
      #mb-seek::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:12px;height:12px;border-radius:50%;background:#34d399;cursor:pointer}
      #music-modal{position:fixed;inset:0;background:rgba(5,7,11,.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:10006}
      #music-modal.hide{display:none!important}
      .pl-item{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;border-radius:8px;background:rgba(15,19,26,.85);border:1px solid rgba(255,255,255,.08);margin-bottom:6px;font-size:12.5px;cursor:pointer}
      .pl-item.act{border-color:#34d399;background:rgba(52,211,153,.12)}
      .pl-badge{font-size:10px;padding:1px 5px;border-radius:4px;font-weight:700;margin-right:6px;font-family:monospace}
      .pl-badge.yt{background:rgba(248,113,113,.2);color:#f87171;border:1px solid rgba(248,113,113,.4)}
      .pl-badge.sp{background:rgba(52,211,153,.2);color:#34d399;border:1px solid rgba(52,211,153,.4)}
      .pl-badge.au{background:rgba(56,189,248,.2);color:#38bdf8;border:1px solid rgba(56,189,248,.4)}
      #sp-embed-box iframe{width:100%;height:80px;border:none;border-radius:8px;margin-top:6px}
    `;
    document.head.appendChild(style);

    const modal = document.createElement('div');
    modal.id = 'music-modal';
    modal.className = 'hide';
    modal.onclick = e => { if(e.target === modal) modal.classList.add('hide'); };
    modal.innerHTML = `
      <div class="card" style="width:100%;max-width:430px;margin:0;border-color:var(--accent);max-height:85vh;display:flex;flex-direction:column">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <b style="color:#34d399;font-size:15px;letter-spacing:.04em">PLAYLIST // BGM</b>
          <button class="sub" style="padding:3px 10px;font-size:12px" onclick="MusicPlayer.closeModal()">×</button>
        </div>
        <div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.08)">
          <div style="font-size:11.5px;color:#94a3b8;margin-bottom:5px">YouTube または Spotify のリンクを貼って登録</div>
          <input id="m-add-title" placeholder="曲名 (任意・空欄なら自動設定)" style="width:100%;padding:7px 10px;font-size:12.5px;margin-bottom:6px">
          <div style="display:flex;gap:6px">
            <input id="m-add-url" placeholder="YouTube または Spotify のURLを貼り付け" style="flex:1;padding:7px 10px;font-size:12.5px">
            <button style="padding:7px 12px;font-size:12.5px" onclick="MusicPlayer.addFromInput()">追加</button>
          </div>
        </div>
        <div id="m-playlist" style="overflow-y:auto;flex:1;padding-right:2px"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const bar = document.createElement('div');
    bar.id = 'music-bar';
    bar.className = 'hide';
    bar.innerHTML = `
      <div class="mb-inner">
        <div class="mb-top">
          <div class="mb-title" id="mb-title">STOPPED</div>
          <div class="mb-ctrls">
            <button class="mb-btn" onclick="MusicPlayer.skip(-10)">-10s</button>
            <button class="mb-btn play" id="mb-play" onclick="MusicPlayer.togglePlay()">PLAY</button>
            <button class="mb-btn" onclick="MusicPlayer.skip(10)">+10s</button>
            <button class="mb-btn" onclick="MusicPlayer.next()">NEXT</button>
            <button class="mb-btn" onclick="MusicPlayer.stopAndHide()">×</button>
          </div>
        </div>
        <div class="mb-seek-row" id="mb-seek-wrap">
          <span id="mb-cur">0:00</span>
          <input type="range" id="mb-seek" min="0" max="100" value="0" step="0.1" oninput="MusicPlayer.seekTo(this.value)">
          <span id="mb-dur">0:00</span>
        </div>
        <div id="sp-embed-box" class="hide"></div>
      </div>
    `;
    document.body.appendChild(bar);

    const ytDiv = document.createElement('div');
    ytDiv.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px';
    ytDiv.innerHTML = '<div id="yt-hidden-player"></div>';
    document.body.appendChild(ytDiv);
  }
  function parseUrl(raw){
    const url = raw.trim();
    if(!url) return null;
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/);
    if(ytMatch) return { type: 'youtube', mediaId: ytMatch[1], src: url };
    const spMatch = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|playlist|album)\/([a-zA-Z0-9]+)/);
    if(spMatch) return { type: 'spotify', spKind: spMatch[1], mediaId: spMatch[2], src: url };
    if(/^https?:\/\/.+\.(mp3|wav|ogg|m4a)(\?.*)?$/i.test(url)) return { type: 'audio', src: url };
    return null;
  }

  function ensureYtApi(){
    if(window.YT && window.YT.Player) return;
    if(document.getElementById('yt-iframe-api')) return;
    const tag = document.createElement('script');
    tag.id = 'yt-iframe-api';
    tag.src = 'https://youtube.com';
    document.head.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = function(){
    ytPlayer = new YT.Player('yt-hidden-player', {
      height: '1', width: '1',
      playerVars: { autoplay: 0, controls: 0, playsinline: 1 },
      events: {
        onReady: () => {
          ytReady = true;
          if(pendingYtId){ ytPlayer.loadVideoById(pendingYtId); pendingYtId = null; }
        },
        onStateChange: e => {
          if(e.data === YT.PlayerState.ENDED) nextTrack();
          if(e.data === YT.PlayerState.PLAYING){ isPlaying = true; updateBarUI(); }
          if(e.data === YT.PlayerState.PAUSED){ isPlaying = false; updateBarUI(); }
        }
      }
    });
  };

  function fmtTime(sec){
    if(!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function stopAllEngines(){
    audioEl.pause();
    if(ytReady && ytPlayer && ytPlayer.pauseVideo){
      try{ ytPlayer.pauseVideo(); }catch(e){}
    }
    const spBox = document.getElementById('sp-embed-box');
    if(spBox){ spBox.innerHTML = ''; spBox.classList.add('hide'); }
  }

  async function playTrack(idx){
    if(idx < 0 || idx >= tracks.length) idx = 0;
    curIdx = idx;
    saveMusicState();
    const tr = tracks[curIdx];
    stopAllEngines();

    const bar = document.getElementById('music-bar');
    const seekWrap = document.getElementById('mb-seek-wrap');
    const spBox = document.getElementById('sp-embed-box');
    bar.classList.remove('hide');
    document.body.style.paddingBottom = '86px';

    if(tr.type === 'audio'){
      seekWrap.classList.remove('hide');
      spBox.classList.add('hide');
      let playSrc = tr.src;
      if(tr.id === 'init_bgm'){
        const blobUrl = await preloadDefaultAudio();
        if(blobUrl) playSrc = blobUrl;
      }
      audioEl.src = playSrc;
      audioEl.load();
      const p = audioEl.play();
      if(p !== undefined){
        p.then(() => { isPlaying = true; updateBarUI(); })
         .catch(err => { isPlaying = false; updateBarUI(); alert('再生エラー (' + tr.src + '): ' + err.message); });
      }
    } else if(tr.type === 'youtube'){
      seekWrap.classList.remove('hide');
      spBox.classList.add('hide');
      ensureYtApi();
      isPlaying = true;
      if(ytReady && ytPlayer) ytPlayer.loadVideoById(tr.mediaId);
      else pendingYtId = tr.mediaId;
      updateBarUI();
    } else if(tr.type === 'spotify'){
      seekWrap.classList.add('hide');
      spBox.classList.remove('hide');
      spBox.innerHTML = `<iframe src="https://spotify.com{tr.spKind}/${tr.mediaId}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
      isPlaying = true;
      updateBarUI();
    }
    renderPlaylist();
  }

  function togglePlay(){
    const tr = tracks[curIdx];
    if(!tr) return;
    if(tr.type === 'audio'){
      if(audioEl.paused){ audioEl.play(); isPlaying = true; }
      else { audioEl.pause(); isPlaying = false; }
    } else if(tr.type === 'youtube' && ytReady && ytPlayer){
      const st = ytPlayer.getPlayerState();
      if(st === YT.PlayerState.PLAYING){ ytPlayer.pauseVideo(); isPlaying = false; }
      else { ytPlayer.playVideo(); isPlaying = true; }
    }
    updateBarUI();
  }

  function skip(sec){
    const tr = tracks[curIdx];
    if(!tr) return;
    if(tr.type === 'audio'){
      audioEl.currentTime = Math.max(0, Math.min(audioEl.duration || 0, audioEl.currentTime + sec));
    } else if(tr.type === 'youtube' && ytReady && ytPlayer){
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;
      ytPlayer.seekTo(Math.max(0, Math.min(dur, cur + sec)), true);
    }
    updateProgress();
  }

  function seekTo(pct){
    const tr = tracks[curIdx];
    if(!tr) return;
    const ratio = parseFloat(pct) / 100;
    if(tr.type === 'audio' && isFinite(audioEl.duration)){
      audioEl.currentTime = audioEl.duration * ratio;
    } else if(tr.type === 'youtube' && ytReady && ytPlayer){
      const dur = ytPlayer.getDuration() || 0;
      if(dur > 0) ytPlayer.seekTo(dur * ratio, true);
    }
  }

  function nextTrack(){ playTrack((curIdx + 1) % tracks.length); }

  function stopAndHide(){
    stopAllEngines();
    isPlaying = false;
    const bar = document.getElementById('music-bar');
    if(bar) bar.classList.add('hide');
    document.body.style.paddingBottom = '32px';
  }

  function updateBarUI(){
    const tr = tracks[curIdx];
    const tEl = document.getElementById('mb-title');
    const pEl = document.getElementById('mb-play');
    if(tEl && tr) tEl.textContent = tr.title;
    if(pEl) pEl.textContent = isPlaying ? 'PAUSE' : 'PLAY';
  }

  function updateProgress(){
    const tr = tracks[curIdx];
    if(!tr) return;
    let cur = 0, dur = 0;
    if(tr.type === 'audio'){ cur = audioEl.currentTime || 0; dur = audioEl.duration || 0; }
    else if(tr.type === 'youtube' && ytReady && ytPlayer && ytPlayer.getCurrentTime){ cur = ytPlayer.getCurrentTime() || 0; dur = ytPlayer.getDuration() || 0; }
    const curEl = document.getElementById('mb-cur'), durEl = document.getElementById('mb-dur'), seekEl = document.getElementById('mb-seek');
    if(curEl) curEl.textContent = fmtTime(cur);
    if(durEl) durEl.textContent = fmtTime(dur);
    if(seekEl && dur > 0) seekEl.value = (cur / dur) * 100;
  }

  function renderPlaylist(){
    const box = document.getElementById('m-playlist');
    if(!box) return;
    box.innerHTML = tracks.map((t, i) => {
      const badge = t.type === 'youtube' ? '<span class="pl-badge yt">YT</span>'
                  : t.type === 'spotify' ? '<span class="pl-badge sp">SP</span>'
                  : '<span class="pl-badge au">BGM</span>';
      const delBtn = t.id === 'init_bgm' ? '' : `<button class="sub" style="padding:3px 7px;font-size:11px;color:#f87171" onclick="event.stopPropagation();MusicPlayer.removeTrack(${i})">削除</button>`;
      return `<div class="pl-item ${i === curIdx ? 'act' : ''}" onclick="MusicPlayer.playTrack(${i})">
        <div style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${badge}<span>${t.title}</span></div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <button style="padding:3px 9px;font-size:11px;font-family:monospace" onclick="event.stopPropagation();MusicPlayer.playTrack(${i})">PLAY</button>
          ${delBtn}
        </div>
      </div>`;
    }).join('');
  }

  function addFromInput(){
    const uInp = document.getElementById('m-add-url');
    const tInp = document.getElementById('m-add-title');
    const parsed = parseUrl(uInp.value);
    if(!parsed){ alert('有効な YouTube または Spotify のURLを入力してください'); return; }
    const defaultName = parsed.type === 'youtube' ? `YouTube (${parsed.mediaId})`
                      : parsed.type === 'spotify' ? `Spotify ${parsed.spKind} (${parsed.mediaId})`
                      : 'Custom Audio';
    const title = tInp.value.trim() || defaultName;
    tracks.push({ id: 'tr_' + Date.now(), title, ...parsed });
    uInp.value = ''; tInp.value = '';
    saveMusicState();
    renderPlaylist();
  }

  function removeTrack(idx){
    if(tracks[idx]?.id === 'init_bgm') return;
    tracks.splice(idx, 1);
    if(curIdx >= tracks.length) curIdx = 0;
    saveMusicState();
    renderPlaylist();
  }

  audioEl.addEventListener('ended', nextTrack);

  window.MusicPlayer = {
    openModal: () => { renderPlaylist(); document.getElementById('music-modal').classList.remove('hide'); },
    closeModal: () => { document.getElementById('music-modal').classList.add('hide'); },
    playTrack, togglePlay, skip, seekTo, next: nextTrack, stopAndHide, addFromInput, removeTrack
  };

  window.addEventListener('DOMContentLoaded', () => {
    loadMusicState();
    injectUI();
    preloadDefaultAudio(); // 起動時に初期曲を裏で事前ダウンロード
    setInterval(updateProgress, 500);
  });
})();
