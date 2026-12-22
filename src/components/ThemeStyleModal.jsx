import React, { useState, useEffect } from 'react';
import { X, RefreshCw, RotateCcw, Check, Sparkles } from 'lucide-react';
import {
  BG_PRESETS,
  FONT_PRESETS,
  CUSTOM_FONT_SUGGESTIONS,
} from '../utils/themeEngine';

export default function ThemeStyleModal({
  isOpen,
  onClose,
  bgHex,
  fontId,
  customFontFamily,
  fontStyle,
  letterSpacing,
  onSelectBgHex,
  onSelectFontId,
  onApplyCustomFont,
  onSelectFontStyle,
  onSelectLetterSpacing,
  onCyclePreset,
  onResetTheme,
}) {
  const [customDraft, setCustomDraft] = useState(customFontFamily || '');
  const [showCustomInput, setShowCustomInput] = useState(fontId === 'custom');

  useEffect(() => {
    setCustomDraft(customFontFamily || '');
    if (fontId === 'custom') setShowCustomInput(true);
  }, [customFontFamily, fontId, isOpen]);

  if (!isOpen) return null;

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!customDraft.trim()) return;
    onApplyCustomFont(customDraft.trim());
  };

  return (
    <div
      className="absolute inset-0 flex items-end"
      style={{ backgroundColor: 'rgba(12, 18, 15, 0.52)', zIndex: 55 }}
      onClick={onClose}
    >
      <div
        className="w-full animate-slide-up"
        style={{
          backgroundColor: 'var(--bg-app)',
          color: 'var(--ink-primary)',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderTop: '1px solid var(--border-subtle)',
          padding: '18px 20px 24px',
          maxHeight: '86%',
          overflowY: 'auto',
          boxShadow: '0 -12px 40px rgba(0,0,0,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row */}
        <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
          <div>
            <p className="tracking-label" style={{ color: 'var(--ink-secondary)', margin: '0 0 3px 0' }}>
              APPEARANCE & FONT
            </p>
            <h3 className="font-serif-display" style={{ fontSize: 21, margin: 0 }}>
              Customize Whole UI
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appearance settings"
            className="btn-press flex items-center justify-center border-none"
            style={{
              width: 34,
              height: 34,
              borderRadius: '9999px',
              backgroundColor: 'var(--bg-tile)',
              color: 'var(--ink-primary)',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* One-tap Cycle + Reset Row */}
        <div className="flex items-center gap-2" style={{ marginBottom: 18 }}>
          <button
            type="button"
            onClick={onCyclePreset}
            className="btn-press flex-1 flex items-center justify-center gap-2 border-none"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
              padding: '11px 14px',
              borderRadius: 14,
              fontSize: 12.5,
              fontWeight: 600,
            }}
          >
            <RefreshCw size={14} />
            Cycle Color & Font
          </button>
          <button
            type="button"
            onClick={onResetTheme}
            className="btn-press flex items-center justify-center gap-1.5"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-strong)',
              padding: '11px 14px',
              borderRadius: 14,
              fontSize: 12.5,
              fontWeight: 600,
            }}
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>

        {/* Background Color Section */}
        <div style={{ marginBottom: 18 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <span className="tracking-label" style={{ color: 'var(--ink-secondary)', fontSize: 10 }}>
              BACKGROUND COLOR
            </span>
            <span style={{ fontSize: 11.5, color: 'var(--ink-muted)', fontWeight: 600 }}>
              {bgHex.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              alignItems: 'center',
            }}
          >
            {BG_PRESETS.map((preset) => {
              const active = bgHex.toLowerCase() === preset.hex.toLowerCase();
              return (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.name}
                  onClick={() => onSelectBgHex(preset.hex)}
                  className="btn-press flex items-center justify-center"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '9999px',
                    backgroundColor: preset.hex,
                    border: active
                      ? '2.5px solid var(--accent-active-text)'
                      : '1.5px solid var(--border-strong)',
                    boxShadow: active ? '0 0 0 2px var(--bg-app)' : 'none',
                    padding: 0,
                  }}
                >
                  {active && (
                    <Check
                      size={14}
                      color={preset.id === 'midnight' ? '#FFFFFF' : '#181E1A'}
                      strokeWidth={2.8}
                    />
                  )}
                </button>
              );
            })}

            {/* Native Custom Color Picker */}
            <label
              title="Pick custom background color"
              className="btn-press inline-flex items-center gap-1.5"
              style={{
                height: 34,
                padding: '0 10px',
                borderRadius: 9999,
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                fontSize: 11.5,
                fontWeight: 600,
                color: 'var(--ink-primary)',
                cursor: 'pointer',
              }}
            >
              <input
                type="color"
                value={bgHex}
                onChange={(e) => onSelectBgHex(e.target.value)}
                style={{
                  width: 18,
                  height: 18,
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              />
              <span>Custom</span>
            </label>
          </div>
        </div>

        {/* Font Style Section */}
        <div style={{ marginBottom: 18 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <span className="tracking-label" style={{ color: 'var(--ink-secondary)', fontSize: 10 }}>
              FONT STYLE
            </span>
            <button
              type="button"
              onClick={() => setShowCustomInput((v) => !v)}
              className="btn-press inline-flex items-center gap-1"
              style={{
                padding: '4px 10px',
                borderRadius: 9999,
                backgroundColor:
                  showCustomInput || fontId === 'custom'
                    ? 'var(--accent-primary)'
                    : 'var(--bg-tile)',
                color:
                  showCustomInput || fontId === 'custom'
                    ? '#FFFFFF'
                    : 'var(--ink-primary)',
                border: 'none',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <Sparkles size={11} />
              Custom
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2" style={{ marginBottom: showCustomInput ? 12 : 0 }}>
            {FONT_PRESETS.map((preset) => {
              const active = fontId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onSelectFontId(preset.id);
                    setShowCustomInput(false);
                  }}
                  className="btn-press text-left"
                  style={{
                    padding: '10px 12px',
                    borderRadius: 14,
                    backgroundColor: active ? 'var(--accent-badge-soft)' : 'var(--bg-card)',
                    border: active
                      ? '1.5px solid var(--accent-active-text)'
                      : '1px solid var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      fontFamily: preset.displayFamily || preset.family,
                      marginBottom: 2,
                    }}
                  >
                    {preset.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{preset.sample}</div>
                </button>
              );
            })}
          </div>

          {/* Custom Google / System Font Input */}
          {showCustomInput && (
            <div
              className="card-surface rounded-2xl"
              style={{ padding: '12px', marginTop: 8 }}
            >
              <form onSubmit={handleApplySubmit} className="flex gap-2" style={{ marginBottom: 10 }}>
                <input
                  type="text"
                  value={customDraft}
                  onChange={(e) => setCustomDraft(e.target.value)}
                  placeholder="Type font (e.g. Poppins, Georgia)"
                  className="flex-1 outline-none"
                  style={{
                    backgroundColor: 'var(--bg-inset)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    padding: '8px 11px',
                    fontSize: 12.5,
                    minWidth: 0,
                  }}
                />
                <button
                  type="submit"
                  className="btn-press border-none"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: '#FFFFFF',
                    borderRadius: 10,
                    padding: '0 14px',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Apply
                </button>
              </form>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {CUSTOM_FONT_SUGGESTIONS.map((name) => {
                  const active =
                    fontId === 'custom' &&
                    customFontFamily.toLowerCase() === name.toLowerCase();
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setCustomDraft(name);
                        onApplyCustomFont(name);
                      }}
                      className="btn-press"
                      style={{
                        padding: '5px 10px',
                        borderRadius: 9999,
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-tile)',
                        color: active ? '#FFFFFF' : 'var(--ink-primary)',
                        border: 'none',
                        fontSize: 11,
                        fontWeight: 500,
                      }}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Typography Style & Spacing Controls */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span
              className="tracking-label"
              style={{ display: 'block', color: 'var(--ink-secondary)', fontSize: 10, marginBottom: 7 }}
            >
              STYLE
            </span>
            <div className="card-surface grid grid-cols-2" style={{ padding: 3, borderRadius: 12 }}>
              {[
                { id: 'normal', label: 'Normal' },
                { id: 'italic', label: 'Italic' },
              ].map((opt) => {
                const active = fontStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectFontStyle(opt.id)}
                    className="btn-press border-none"
                    style={{
                      padding: '7px 0',
                      borderRadius: 9,
                      backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                      color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                      fontSize: 12,
                      fontWeight: 600,
                      fontStyle: opt.id,
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span
              className="tracking-label"
              style={{ display: 'block', color: 'var(--ink-secondary)', fontSize: 10, marginBottom: 7 }}
            >
              SPACING
            </span>
            <div className="card-surface grid grid-cols-3" style={{ padding: 3, borderRadius: 12 }}>
              {[
                { id: 'tight', label: 'Tight' },
                { id: 'normal', label: 'Normal' },
                { id: 'wide', label: 'Wide' },
              ].map((opt) => {
                const active = letterSpacing === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectLetterSpacing(opt.id)}
                    className="btn-press border-none"
                    style={{
                      padding: '7px 0',
                      borderRadius: 9,
                      backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                      color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
