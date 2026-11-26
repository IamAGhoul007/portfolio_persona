import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Terminal,
  Zap,
  Cpu,
  Mail,
  Volume2,
  VolumeX,
  Sparkles,
  FileDown,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { playBoop, playChime, playPop } from '../utils/audio';

/**
 * 21st.dev Inspired: Tactical Ctrl+K / Cmd+K Command Palette
 * Lets visitors jump directly to any S.E.E.S. sector, launch simulators,
 * inspect/overclock skills, or toggle system protocols from the keyboard.
 */
export function CommandPalette({
  isOpen,
  onClose,
  menuItems = [],
  projects = [],
  skillsData = [],
  bgmMuted,
  onSelectTab,
  onOpenSimulator,
  onOpenContact,
  onToggleBgm,
  onToggleScanlines,
  onCelebrate,
  onJumpToSkill,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const items = [];

    menuItems.forEach((m, idx) => {
      items.push({
        id: `nav-${m.id}`,
        group: 'TACTICAL SECTORS',
        title: m.label,
        subtitle: m.desc,
        shortcut: `[${idx + 1}]`,
        icon: Terminal,
        keywords: `${m.id} ${m.label} ${m.desc}`,
        run: () => onSelectTab?.(m.id),
      });
    });

    projects.forEach((proj) => {
      items.push({
        id: `sim-${proj.id}`,
        group: 'AI SIMULATORS',
        title: `Launch ${proj.title}`,
        subtitle: proj.subtitle,
        shortcut: 'SIM',
        icon: Cpu,
        keywords: `${proj.title} ${proj.subtitle} ${proj.tags?.join(' ')}`,
        run: () => onOpenSimulator?.(proj),
      });
    });

    items.push(
      {
        id: 'act-contact',
        group: 'SYSTEM PROTOCOLS',
        title: 'Initiate Direct Comms',
        subtitle: 'Open S.E.E.S. transmission composer & contact links',
        shortcut: 'COMM',
        icon: Mail,
        keywords: 'contact email phone hire message',
        run: () => onOpenContact?.(),
      },
      {
        id: 'act-resume',
        group: 'SYSTEM PROTOCOLS',
        title: 'Download Resume PDF',
        subtitle: 'Aman_Mathur_Resume.pdf — Prodapt SDE & AI Architect',
        shortcut: 'PDF',
        icon: FileDown,
        keywords: 'resume cv pdf download',
        run: () => {
          const link = document.createElement('a');
          link.href = './Aman_Mathur_Resume.pdf';
          link.download = 'Aman_Mathur_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-bgm',
        group: 'SYSTEM PROTOCOLS',
        title: bgmMuted ? 'Engage Iwatodai Lo-Fi BGM' : 'Mute Iwatodai Lo-Fi BGM',
        subtitle: 'Toggle Persona 3 Reload background music frequency',
        shortcut: '[M]',
        icon: bgmMuted ? Volume2 : VolumeX,
        keywords: 'audio music bgm sound mute volume',
        run: () => onToggleBgm?.(),
      },
      {
        id: 'act-scanlines',
        group: 'SYSTEM PROTOCOLS',
        title: 'Toggle CRT Scanlines Overlay',
        subtitle: 'Switch tactical monitor scanline filter on/off',
        shortcut: 'CRT',
        icon: Sparkles,
        keywords: 'scanlines crt display visual',
        run: () => onToggleScanlines?.(),
      },
      {
        id: 'act-celebrate',
        group: 'SYSTEM PROTOCOLS',
        title: 'All-Out Confetti Burst',
        subtitle: 'Trigger S.E.E.S. tactical celebration (+trophy progress)',
        shortcut: 'AOA',
        icon: Zap,
        keywords: 'confetti celebrate secret easter egg',
        run: () => onCelebrate?.(),
      }
    );

    skillsData.forEach((cat) => {
      cat.skills.forEach((skill) => {
        items.push({
          id: `skill-${skill.name}`,
          group: 'TECHNICAL ARSENAL',
          title: skill.name,
          subtitle: `${cat.category} — ${skill.highlight} (${skill.level}%)`,
          shortcut: '+100 XP',
          icon: Zap,
          keywords: `${skill.name} ${cat.category} ${skill.highlight}`,
          run: () => onJumpToSkill?.(skill.name),
        });
      });
    });

    return items;
  }, [
    menuItems,
    projects,
    skillsData,
    bgmMuted,
    onSelectTab,
    onOpenSimulator,
    onOpenContact,
    onToggleBgm,
    onToggleScanlines,
    onCelebrate,
    onJumpToSkill,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return commands.filter((c) => c.group !== 'TECHNICAL ARSENAL').slice(0, 14);
    }
    return commands
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.keywords.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        playPop();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        playBoop();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        playBoop();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        playChime();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="p3-cmd-backdrop"
      onClick={() => {
        playPop();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="S.E.E.S. Tactical Command Palette"
    >
      <div className="p3-cmd-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="p3-cmd-header">
          <Search size={18} style={{ color: 'var(--p3-cyan)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to sector, simulator, skill (e.g. LangGraph, Telecom, System)..."
            className="p3-cmd-input"
            aria-label="Search tactical commands"
          />
          <button
            type="button"
            onClick={() => {
              playPop();
              onClose();
            }}
            className="p3-cmd-close"
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p3-cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="p3-cmd-empty">
              NO TACTICAL TARGET MATCHED &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              const showGroupHeader = item.group !== prevGroup;

              return (
                <React.Fragment key={item.id}>
                  {showGroupHeader && (
                    <div className="p3-cmd-group">{item.group}</div>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`p3-cmd-item ${isSelected ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      playChime();
                      item.run();
                      onClose();
                    }}
                  >
                    <div className="p3-cmd-item-left">
                      <span className="p3-cmd-item-icon">
                        <Icon size={15} />
                      </span>
                      <div className="p3-cmd-item-text">
                        <span className="p3-cmd-item-title">{item.title}</span>
                        <span className="p3-cmd-item-sub">{item.subtitle}</span>
                      </div>
                    </div>
                    <span className="p3-cmd-shortcut">{item.shortcut}</span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        <div className="p3-cmd-footer">
          <span className="p3-cmd-footer-kbd">
            <kbd>↑</kbd> <kbd>↓</kbd> NAVIGATE &middot; <kbd><CornerDownLeft size={11} style={{ verticalAlign: 'middle' }} /></kbd> EXECUTE &middot; <kbd>ESC</kbd> CLOSE
          </span>
          <span className="p3-cmd-footer-touch">
            TAP ANY COMMAND TO EXECUTE
          </span>
          <span style={{ color: 'var(--p3-cyan)' }}>S.E.E.S. COMMAND MATRIX</span>
        </div>
      </div>
    </div>
  );
}
