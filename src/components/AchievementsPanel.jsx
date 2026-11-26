import React, { useState } from 'react';
import { Trophy, Lock, CheckCircle2, RotateCcw } from 'lucide-react';
import { playPop, playChime } from '../utils/audio';
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_TIERS,
  getAchievementProgress,
  getAchievementSublabel,
} from '../data/achievements';
import {
  SakugaProgress,
  SakugaRadio,
  SakugaCheckbox,
  SakugaInput,
  SakugaButton,
  showSakugaToast,
} from './SakugaControls';
import { HolographicCard } from './TwentyFirstUI';

export function AchievementsPanel({ achievementState, sessionLevel = 0, onResetAchievements }) {
  const [tierFilter, setTierFilter] = useState('ALL');
  const [hideUnlocked, setHideUnlocked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const unlockedMap = achievementState?.unlocked || {};
  const stats = achievementState?.stats || {};

  const unlockedCount = ACHIEVEMENTS.filter((a) => Boolean(unlockedMap[a.id])).length;
  const unlockedExcludingMessiah = ACHIEVEMENTS.filter(
    (a) => a.id !== 'messiah-ascension' && Boolean(unlockedMap[a.id])
  ).length;
  const evalContext = { sessionLevel, unlockedCountExcludingMessiah: unlockedExcludingMessiah };
  const totalCount = ACHIEVEMENTS.length;
  const completionRatio = totalCount > 0 ? unlockedCount / totalCount : 0;
  const earnedXp = ACHIEVEMENTS.reduce(
    (sum, a) => (unlockedMap[a.id] ? sum + a.xp : sum),
    0
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredAchievements = ACHIEVEMENTS.filter((ach) => {
    const isUnlocked = Boolean(unlockedMap[ach.id]);
    if (tierFilter !== 'ALL' && ach.tier !== tierFilter) return false;
    if (hideUnlocked && isUnlocked) return false;
    if (
      query &&
      !ach.title.toLowerCase().includes(query) &&
      !ach.description.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });

  const handleResetClick = () => {
    if (!confirmReset) {
      playPop();
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    playChime();
    setConfirmReset(false);
    onResetAchievements?.();
    showSakugaToast('DEVICE TROPHIES RESET');
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.2rem' }}>
        <div>
          <div
            className="p3-banner-title"
            style={{ fontSize: '1.2rem', padding: '0.15rem 0.8rem', background: '#FFE600', color: '#000' }}
          >
            <span>TROPHY ARCHIVE // S.E.E.S. MEDALS</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', color: '#FFF', lineHeight: 1, marginTop: '0.3rem' }}>
            ACHIEVEMENTS &amp; FEATS
          </h2>
        </div>

        <div
          style={{
            background: 'rgba(255, 230, 0, 0.12)',
            border: '1.5px solid var(--p3-gold)',
            padding: '0.35rem 0.75rem',
            fontFamily: 'var(--font-p3-mono)',
            fontSize: '0.8rem',
            color: 'var(--p3-gold)',
            fontWeight: 700,
          }}
        >
          {unlockedCount} / {totalCount} UNLOCKED · {earnedXp} TROPHY XP
        </div>
      </div>

      {/* Overall Trophy Completion Storm-Cloud Progress */}
      <div
        style={{
          background: 'rgba(5, 14, 42, 0.85)',
          border: '2px solid var(--p3-cyan)',
          boxShadow: '4px 4px 0 #000',
          padding: '0.9rem 1.15rem 1rem',
          marginBottom: '1.25rem',
          overflow: 'visible',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', fontFamily: 'var(--font-p3-mono)', fontSize: '0.75rem' }}>
          <span style={{ color: 'var(--p3-cyan)', fontWeight: 700 }}>
            ARCHIVE COMPLETION // SAVED TO THIS DEVICE
          </span>
          <span style={{ color: '#94A3B8' }}>
            EASY → MEDIUM → HARD → IMPOSSIBLE
          </span>
        </div>

        <SakugaProgress
          value={completionRatio}
          label="Trophy Archive Completion"
          doneLabel="PLATINUM S.E.E.S. ✓"
        />
      </div>

      {/* Filters Card */}
      <div
        style={{
          background: 'rgba(5, 12, 34, 0.85)',
          border: '1.5px solid var(--p3-border)',
          padding: '0.95rem 1.1rem',
          marginBottom: '1.3rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.8rem',
        }}
      >
        <SakugaRadio
          label="Achievement Tier Filter"
          horizontal
          value={tierFilter}
          options={[
            { value: 'ALL', label: 'All Tiers' },
            { value: 'EASY', label: 'Easy' },
            { value: 'MEDIUM', label: 'Medium' },
            { value: 'HARD', label: 'Hard' },
            { value: 'IMPOSSIBLE', label: 'Impossible' },
          ]}
          onChange={(val) => {
            playPop();
            setTierFilter(val);
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem', borderTop: '1px solid rgba(27, 43, 92, 0.7)', paddingTop: '0.75rem' }}>
          <div style={{ flex: '1 1 220px', maxWidth: '360px', minWidth: 0 }}>
            <SakugaInput
              value={searchQuery}
              onChange={setSearchQuery}
              label="Search achievements"
              placeholder="Search achievements or hints..."
            />
          </div>

          <SakugaCheckbox
            checked={hideUnlocked}
            onChange={(val) => {
              playPop();
              setHideUnlocked(val);
            }}
          >
            Hide Unlocked
          </SakugaCheckbox>
        </div>
      </div>

      {/* Achievement Cards Grid */}
      {filteredAchievements.length === 0 ? (
        <div
          style={{
            padding: '1.6rem',
            border: '1px dashed var(--p3-border)',
            textAlign: 'center',
            fontFamily: 'var(--font-p3-mono)',
            color: '#94A3B8',
            marginBottom: '1.25rem',
          }}
        >
          No achievements match the current filter.
        </div>
      ) : (
        <div className="p3-grid-certs" style={{ marginBottom: '1.4rem' }}>
          {filteredAchievements.map((ach) => {
            const unlockedAt = unlockedMap[ach.id];
            const isUnlocked = Boolean(unlockedAt);
            const tierMeta = ACHIEVEMENT_TIERS[ach.tier] || ACHIEVEMENT_TIERS.EASY;
            const currentVal = getAchievementProgress(ach, stats, evalContext);
            const sublabel = !isUnlocked ? getAchievementSublabel(ach, stats, evalContext) : null;
            const pct = Math.min(100, Math.round((currentVal / ach.progressTarget) * 100));

            return (
              <HolographicCard
                key={ach.id}
                borderBeam={isUnlocked && (ach.tier === 'HARD' || ach.tier === 'IMPOSSIBLE')}
                beamColor={tierMeta.color}
                spotlightColor={tierMeta.bg}
                style={{
                  background: isUnlocked ? 'rgba(5, 16, 48, 0.92)' : 'rgba(5, 10, 28, 0.72)',
                  border: isUnlocked ? `2px solid ${tierMeta.color}` : '1px solid var(--p3-border)',
                  boxShadow: isUnlocked ? `4px 4px 0 #000, 0 0 18px ${tierMeta.bg}` : '2px 2px 0 #000',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  opacity: isUnlocked ? 1 : 0.86,
                }}
              >
                <div>
                  {/* Top Row: Tier Badge + Status */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                    <span
                      style={{
                        background: tierMeta.bg,
                        border: `1px solid ${tierMeta.color}`,
                        color: tierMeta.color,
                        fontFamily: 'var(--font-p3-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '0.12rem 0.5rem',
                      }}
                    >
                      {tierMeta.label}
                    </span>

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontFamily: 'var(--font-p3-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: isUnlocked ? '#10B981' : '#64748B',
                      }}
                    >
                      {isUnlocked ? (
                        <>
                          <CheckCircle2 size={14} />
                          <span>UNLOCKED</span>
                        </>
                      ) : (
                        <>
                          <Lock size={13} />
                          <span>LOCKED</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
                    <Trophy size={16} color={isUnlocked ? tierMeta.color : '#475569'} style={{ flexShrink: 0 }} />
                    <h3 style={{ fontFamily: 'var(--font-p3-display)', fontSize: '1.45rem', color: isUnlocked ? '#FFF' : '#CBD5E1', lineHeight: 1.05 }}>
                      {ach.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '0.86rem', color: isUnlocked ? '#E2E8F0' : '#94A3B8', lineHeight: 1.45, margin: 0 }}>
                    {ach.description}
                  </p>
                </div>

                  {/* Progress Bar & XP Footer */}
                <div>
                  {ach.progressTarget > 1 && (
                    <div style={{ marginBottom: '0.55rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.4rem', fontFamily: 'var(--font-p3-mono)', fontSize: '0.7rem', color: '#94A3B8', marginBottom: '0.2rem' }}>
                        <span>{sublabel || 'PROGRESS'}</span>
                        <span style={{ flexShrink: 0 }}>{isUnlocked ? ach.progressTarget : currentVal} / {ach.progressTarget}</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: '#020617', border: '1px solid #1E293B' }}>
                        <div
                          style={{
                            width: `${isUnlocked ? 100 : pct}%`,
                            height: '100%',
                            background: tierMeta.color,
                            transition: 'width 0.25s ease',
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-p3-mono)', fontSize: '0.72rem', color: '#64748B', borderTop: '1px solid rgba(27, 43, 92, 0.65)', paddingTop: '0.45rem' }}>
                    <span style={{ color: 'var(--p3-gold)', fontWeight: 700 }}>REWARD: +{ach.xp} EXP</span>
                    <span>
                      {isUnlocked
                        ? new Date(unlockedAt).toLocaleDateString()
                        : 'NOT YET EARNED'}
                    </span>
                  </div>
                </div>
              </HolographicCard>
            );
          })}
        </div>
      )}

      {/* Device Reset Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--p3-border)' }}>
        <span style={{ fontFamily: 'var(--font-p3-mono)', fontSize: '0.75rem', color: '#64748B' }}>
          Stored locally in this browser for your device.
        </span>
        <SakugaButton
          variant="secondary"
          tone={confirmReset ? 'crimson' : 'cyan'}
          size="sm"
          onClick={handleResetClick}
        >
          <RotateCcw size={14} />
          <span>{confirmReset ? 'CONFIRM RESET?' : 'RESET DEVICE TROPHIES'}</span>
        </SakugaButton>
      </div>
    </div>
  );
}
