// 命运对决 —— 人机对战。
// 你执「光之决斗者」（玩家 0），AI 执「暗之决斗者」（玩家 1）。
//
// 注意：multiplayer: Local() 必须保留。它不是网络联机，而是让 AI 客户端
// 和人类客户端共享同一局游戏——去掉它 AI 对手就会消失（skill 记录的坑：
// 曾有人为了"修点击问题"删掉它，结果 AI 没了而点击问题依旧）。

import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Client } from 'boardgame.io/react';
import { Local } from 'boardgame.io/multiplayer';
import { DestinyDuel } from './game.js';
import Board from './board.jsx';
import { Compass, Icon } from './arena.jsx';
import { createBotClient } from './bot.js';
import { CARD_CATALOG, cardDescriptionForDisplay, cardNameForDisplay } from './cards.js';
import { setSfx, sfxEnabled, ensureUnlocked } from './sfx.js';
import './app.css';
import './fx.css';

// 页面加载时间戳：保证每次刷新都拿到全新的 matchID。
// 没有它，刷新页面会复用 'duel-0' 这一旧棋局，随机种子不变，
// 玩家会看到同样的卡组和同样的先手（AGENTS.md 踩坑记录）。
const LOAD_STAMP = Date.now().toString(36);

// 客户端与 AI 共享同一个 multiplayer 实例
const mp = Local();

const App = Client({
  game: DestinyDuel,
  board: Board,
  multiplayer: mp,
  debug: false, // 调试面板会浮在棋盘上方拦截点击
});

function CardLibrary({ onClose }) {
  const [cards, setCards] = useState(null);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    // 图鉴与中文卡库并行加载：中文数据按密码对齐，命中则补 zhName/zhDesc。
    Promise.all([
      fetch('/data/cards.catalog.json').then((r) => {
        if (!r.ok) throw new Error(`catalog ${r.status}`);
        return r.json();
      }),
      fetch('/data/zh-cards.json')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([payload, zh]) => {
        const map = zh?.cards || {};
        const merged = (payload.cards || []).map((card) => {
          const t = map[String(card.id)];
          return t
            ? { ...card, zhName: t.name || undefined, zhDesc: t.desc || undefined }
            : card;
        });
        setCards(merged);
      })
      .catch(() => setCards([]));
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = (cards || []).filter((card) => {
    const typeOk = kind === 'all' || card.type === kind;
    const textOk = !normalizedQuery ||
      `${cardNameForDisplay(card)} ${card.name} ${cardDescriptionForDisplay(card)} ${card.desc} ${card.race || ''}`
        .toLowerCase()
        .includes(normalizedQuery);
    return typeOk && textOk;
  });
  const visible = filtered.slice(0, 96);

  return (
    <div className="library-backdrop" role="dialog" aria-modal="true" aria-label="卡牌图鉴">
      <section className="library-panel">
        <div className="library-head">
          <div>
            <div className="library-kicker">CARD ARCHIVE</div>
            <h2>卡牌图鉴 <span>对局卡池 {CARD_CATALOG.length} 张</span></h2>
          </div>
          <button type="button" className="library-close" aria-label="关闭图鉴" onClick={onClose}><Icon name="close" /></button>
        </div>

        <div className="library-tools">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索卡名、效果或种族…"
            aria-label="搜索卡牌"
          />
          <div className="library-filters">
            {[
              ['all', '全部'],
              ['monster', '怪兽'],
              ['spell', '魔法'],
              ['other', '陷阱 / 其他'],
            ].map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={kind === value ? 'is-on' : ''}
                aria-pressed={kind === value}
                onClick={() => setKind(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {cards === null ? (
          <div className="library-empty">正在载入完整卡库…</div>
        ) : cards.length === 0 ? (
          <div className="library-empty">卡库加载失败，请确认开发服务器正在运行。</div>
        ) : (
          <>
            <div className="library-result" role="status">{filtered.length ? `共 ${filtered.length.toLocaleString()} 张 · 显示前 ${visible.length} 张` : '没有找到匹配的卡牌，试试其他关键词。'}</div>
            <div className="library-grid">
              {visible.map((card) => (
                <button type="button" className="library-card" key={card.id} onClick={() => setSelected(card)}>
                  <div className="library-art">
                    <Compass />
                    <img src={card.imageUrlSmall || ''} alt="" loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />
                  </div>
                  <span>{cardNameForDisplay(card)}</span>
                  {card.zhName && card.name && card.name !== card.zhName && (
                    <small className="library-en">{card.name}</small>
                  )}
                  <small>{card.type === 'monster' ? `★${card.level} · 攻 ${card.atk}` : card.sourceType}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {selected && (
          <div className="card-detail">
            <div className="card-detail-top">
              <strong>{cardNameForDisplay(selected)}</strong>
              {selected.zhName && selected.name && selected.name !== selected.zhName && (
                <span className="card-detail-en">{selected.name}</span>
              )}
              <button type="button" onClick={() => setSelected(null)}>收起</button>
            </div>
            <div className="card-detail-meta">
              {selected.sourceType} · {selected.attribute || '—'} · {selected.race || '—'}
              {selected.type === 'monster' && ` · 攻 ${selected.atk} / 防 ${selected.def}`}
            </div>
            <p>{cardDescriptionForDisplay(selected) || '暂无效果文本。'}</p>
            {selected.url && <a href={selected.url} target="_blank" rel="noreferrer">在 YGOPRODeck 查看原卡资料 ↗</a>}
          </div>
        )}
      </section>
    </div>
  );
}

function Page() {
  const [matchN, setMatchN] = useState(0);
  const [sndOn, setSndOn] = useState(sfxEnabled());
  const [musicOn, setMusicOn] = useState(true);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const musicRef = useRef(null);
  // 每局唯一 matchID：必须带页面加载时的时间戳。
  // Local() 在同一进程内按 matchID 缓存棋局——若只用 'duel-0'，
  // 刷新页面会命中旧棋局，seed 不变、先后手与卡组都固定，
  // 玩家看到的永远是同一局（AGENTS.md 踩坑记录）。
  const matchID = `duel-${matchN}-${LOAD_STAMP}`;

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;
    audio.volume = 0.24;
    if (musicOn) {
      audio.play().catch(() => {
        // 浏览器会拦截首次自动播放，首次点击页面时再尝试解锁。
      });
    } else {
      audio.pause();
    }
  }, [musicOn]);

  // 每局创建一个 AI 客户端；换局时停掉旧的
  useEffect(() => {
    const bot = createBotClient({
      game: DestinyDuel,
      multiplayer: mp,
      matchID,
      playerID: '1',
      delayMs: 1100, // 与演出时长匹配：看清一步再走下一步
    });
    return () => bot.stop();
  }, [matchID]);

  const toggleSnd = () => {
    const next = !sndOn;
    setSndOn(next);
    setSfx(next);
  };

  const unlockAudio = () => {
    ensureUnlocked();
    if (musicOn) musicRef.current?.play().catch(() => {});
  };

  return (
    <main onPointerDown={unlockAudio}>
      <audio ref={musicRef} src="/audio/destiny-duel.flac" loop preload="metadata" />
      <header className="hero-header">
        <h1><Compass /><span>命运对决<em>DESTINY DUEL</em></span></h1>
        <span className="mode">人机对战</span>
        <div className="toolbar">
          <button type="button" className="toggle catalog-toggle" onClick={() => setLibraryOpen(true)} aria-label="卡牌图鉴" title="卡牌图鉴">
            <Icon name="cards" /><span>卡牌图鉴</span>
          </button>
          <button type="button" popovertarget="rules" aria-label="对战规则" title="对战规则"><Icon name="book" /><span>对战规则</span></button>
          <button type="button" className={`toggle sound ${sndOn ? 'on' : ''}`} onClick={toggleSnd}
            aria-pressed={sndOn} aria-label="音效" title={sndOn ? '关闭音效' : '开启音效'}>
            <Icon name={sndOn ? 'sound' : 'mute'} />
          </button>
          <button type="button" className={`toggle music ${musicOn ? 'on' : ''}`} onClick={() => setMusicOn((on) => !on)}
            aria-pressed={musicOn} aria-label="背景音乐" title={musicOn ? '关闭音乐' : '开启音乐'}>
            <Icon name={musicOn ? 'music' : 'silent'} />
          </button>
          <button type="button" className="btn restart" onClick={() => setMatchN((n) => n + 1)} aria-label="重新开局" title="重新开局">
            <Icon name="restart" /><span>重新开局</span>
          </button>
        </div>
        <section id="rules" popover="auto" aria-label="对战规则">
          <button type="button" popovertarget="rules" aria-label="关闭规则"><Icon name="close" /></button>
          <h2>对战规则</h2>
          <p>你是光之决斗者，对手由 AI 控制。双方各有 4000 生命、5 个怪兽位。起手 5 张，每回合开始抽 1 张。</p>
          <h3>主要阶段</h3>
          <p>点手牌召唤怪兽或发动魔法。每回合各有 1 次通常召唤和特殊召唤。通常召唤 5–6 星怪兽需 1 只祭品，7 星以上需 2 只。点场上怪兽可切换攻守。</p>
          <h3>战斗阶段</h3>
          <p>双方各自的首回合不能攻击。之后点自己的攻击表示怪兽，再点对方目标。对方空场时，点自己的怪兽就能直接攻击。</p>
          <p>生命值归零或抽牌时无牌可抽即落败。</p>
        </section>
      </header>
      <App key={`p0-${matchN}`} matchID={matchID} playerID="0" debug={false} />
      {libraryOpen && <CardLibrary onClose={() => setLibraryOpen(false)} />}
      <div className="version-badge">
        非官方同人作品 <span>·</span> 卡牌数据 YGOPRODeck <span>·</span> 中文译名 YGOCDB
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Page />);
