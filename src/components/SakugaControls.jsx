import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const TOAST_EVENT = 'p3-sakuga-toast';

/**
 * Trigger the global Sakuga VFX toast notification from anywhere in the app.
 */
export function showSakugaToast(message) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}

/**
 * Global <sakuga-toast> host mounted once at app root.
 */
export function SakugaToastHost() {
  const toastRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      const el = toastRef.current;
      if (el && typeof el.show === 'function') {
        el.show(e.detail);
      }
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, []);

  return (
    <sakuga-toast
      ref={toastRef}
      duration="2.6"
      class="p3-toast-host"
    />
  );
}

/**
 * React wrapper for <sakuga-button>. Supports variant="primary"|"secondary",
 * tone="cyan"|"crimson"|"gold", size="md"|"sm", and imperative .done(holdSeconds).
 */
export const SakugaButton = forwardRef(function SakugaButton(
  {
    children,
    onClick,
    variant = 'primary',
    tone = 'cyan',
    size = 'md',
    disabled = false,
    type = 'button',
    showDoneOnClick = false,
    style,
    className,
    ariaLabel,
  },
  forwardedRef
) {
  const innerRef = useRef(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useImperativeHandle(forwardedRef, () => ({
    done: (hold = 1.8) => innerRef.current?.done?.(hold),
    impact: () => innerRef.current?.impact?.(),
    element: innerRef.current,
  }));

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const handleClick = (e) => {
      if (disabled) return;
      onClickRef.current?.(e, el);
      if (showDoneOnClick && typeof el.done === 'function') {
        el.done(1.6);
      }
    };

    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, [disabled, showDoneOnClick]);

  return (
    <sakuga-button
      ref={innerRef}
      variant={variant === 'secondary' ? 'secondary' : undefined}
      type={type}
      disabled={disabled ? '' : undefined}
      data-tone={tone !== 'cyan' ? tone : undefined}
      data-size={size === 'sm' ? 'sm' : undefined}
      aria-label={ariaLabel}
      class={className}
      style={style}
    >
      {children}
    </sakuga-button>
  );
});

/**
 * React wrapper for <sakuga-toggle>. Syncs checked state and bridges native change events.
 */
export function SakugaToggle({
  checked = false,
  onChange,
  label = 'Toggle',
  disabled = false,
  compact = true,
  style,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Boolean(el.checked) !== Boolean(checked)) {
      el.checked = Boolean(checked);
    }
  }, [checked]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current?.(Boolean(el.checked));
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  return (
    <span className="p3-toggle-slot">
      <sakuga-toggle
        ref={ref}
        label={label}
        checked={checked ? '' : undefined}
        disabled={disabled ? '' : undefined}
        class={compact ? 'p3-compact-toggle' : undefined}
        style={style}
      />
    </span>
  );
}

/**
 * React wrapper for <sakuga-slider>. Syncs value and bridges native input & change events.
 */
export function SakugaSlider({
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  label = 'Slider',
  disabled = false,
  onInput,
  onChange,
  width = '100%',
  style,
}) {
  const ref = useRef(null);
  const onInputRef = useRef(onInput);
  const onChangeRef = useRef(onChange);
  onInputRef.current = onInput;
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (String(el.value) !== String(value)) {
      el.value = String(value);
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleInput = () => {
      onInputRef.current?.(Number(el.value));
    };
    const handleChange = () => {
      onChangeRef.current?.(Number(el.value));
    };
    el.addEventListener('input', handleInput);
    el.addEventListener('change', handleChange);
    return () => {
      el.removeEventListener('input', handleInput);
      el.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <sakuga-slider
      ref={ref}
      value={String(value)}
      min={String(min)}
      max={String(max)}
      step={String(step)}
      unit={unit}
      label={label}
      disabled={disabled ? '' : undefined}
      style={{ '--sk-slider-width': width, display: 'block', ...style }}
    />
  );
}

/**
 * React wrapper for <sakuga-checkbox>. Syncs checked state and bridges change events.
 */
export function SakugaCheckbox({
  checked = false,
  onChange,
  disabled = false,
  children,
  style,
  className,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Boolean(el.checked) !== Boolean(checked)) {
      el.checked = Boolean(checked);
    }
  }, [checked]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current?.(Boolean(el.checked));
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  return (
    <sakuga-checkbox
      ref={ref}
      checked={checked ? '' : undefined}
      disabled={disabled ? '' : undefined}
      class={className}
      style={style}
    >
      {children}
    </sakuga-checkbox>
  );
}

/**
 * React wrapper for <sakuga-radio>. Accepts options=[{ value, label }] and syncs value.
 */
export function SakugaRadio({
  options = [],
  value,
  onChange,
  label = 'Options',
  disabled = false,
  horizontal = false,
  style,
  className,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el || value === undefined) return;
    if (String(el.value) !== String(value)) {
      el.value = String(value);
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current?.(el.value);
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  const optionsKey = options.map((o) => `${o.value}:${o.label}`).join('|');

  return (
    <sakuga-radio
      key={optionsKey}
      ref={ref}
      label={label}
      value={value}
      disabled={disabled ? '' : undefined}
      class={[horizontal ? 'p3-radio-horizontal' : '', className].filter(Boolean).join(' ') || undefined}
      style={style}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} selected={opt.value === value}>
          {opt.label}
        </option>
      ))}
    </sakuga-radio>
  );
}

/**
 * React wrapper for <sakuga-input>. Kicks up anime dust at the caret on every keystroke.
 */
export function SakugaInput({
  value = '',
  onChange,
  onEnter,
  placeholder = '',
  label = 'Text input',
  type = 'text',
  disabled = false,
  width = '100%',
  style,
  className,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  const onEnterRef = useRef(onEnter);
  onChangeRef.current = onChange;
  onEnterRef.current = onEnter;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (String(el.value) !== String(value)) {
      el.value = String(value);
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleInput = () => {
      onChangeRef.current?.(el.value);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && onEnterRef.current) {
        e.preventDefault();
        onEnterRef.current(el.value);
      }
    };
    el.addEventListener('input', handleInput);
    el.addEventListener('keydown', handleKeyDown);
    return () => {
      el.removeEventListener('input', handleInput);
      el.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <sakuga-input
      ref={ref}
      value={value}
      placeholder={placeholder}
      label={label}
      type={type}
      disabled={disabled ? '' : undefined}
      class={className}
      style={{ '--sk-input-width': width, display: 'block', width, ...style }}
    />
  );
}

/**
 * React wrapper for <sakuga-tabs>. Accepts tabs=[{ value, label }] and syncs active value.
 */
export function SakugaTabs({
  tabs = [],
  value,
  onChange,
  label = 'Sections',
  style,
  className,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const selectedIndex = Math.max(
    0,
    tabs.findIndex((t) => String(t.value) === String(value))
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.selected !== selectedIndex) {
      el.selected = selectedIndex;
    }
  }, [selectedIndex]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = (e) => {
      const detail = e.detail || {};
      const matched = tabs[detail.index];
      onChangeRef.current?.(matched ? matched.value : detail.value, detail.index);
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, [tabs]);

  const tabsKey = tabs.map((t) => `${t.value}:${t.label}`).join('|');

  return (
    <sakuga-tabs
      key={tabsKey}
      ref={ref}
      label={label}
      selected={String(selectedIndex)}
      class={className}
      style={{ display: 'block', maxWidth: '100%', ...style }}
    >
      {tabs.map((t) => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </sakuga-tabs>
  );
}

/**
 * React wrapper for <sakuga-progress>. Accepts value in [0..1] and fires onDone when reaching 1.
 */
export const SakugaProgress = forwardRef(function SakugaProgress(
  {
    value = 0,
    label = 'Progress',
    doneLabel = 'MAX SYNC ✓',
    onDone,
    width = '100%',
    style,
    className,
  },
  forwardedRef
) {
  const ref = useRef(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useImperativeHandle(forwardedRef, () => ({
    set: (n, instant) => ref.current?.set?.(n, instant),
    reset: () => ref.current?.reset?.(),
    element: ref.current,
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof el.set === 'function') {
      if (value <= 0 && el.done) {
        el.reset();
      } else {
        el.set(value);
      }
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleDone = () => onDoneRef.current?.();
    el.addEventListener('sakuga:done', handleDone);
    return () => el.removeEventListener('sakuga:done', handleDone);
  }, []);

  return (
    <sakuga-progress
      ref={ref}
      value={String(value)}
      label={label}
      done-label={doneLabel}
      class={className}
      style={{ '--sk-progress-width': width, ...style }}
    />
  );
});

/**
 * React wrapper for <sakuga-rating>. 5-star sequential pop-in rating control.
 */
export function SakugaRating({
  value = 0,
  onChange,
  label = 'Rating',
  disabled = false,
  style,
  className,
}) {
  const ref = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (Number(el.value) !== Number(value)) {
      el.value = Number(value);
    }
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleChange = () => {
      onChangeRef.current?.(Number(el.value));
    };
    el.addEventListener('change', handleChange);
    return () => el.removeEventListener('change', handleChange);
  }, []);

  return (
    <sakuga-rating
      ref={ref}
      value={String(value)}
      label={label}
      disabled={disabled ? '' : undefined}
      class={className}
      style={style}
    />
  );
}

/**
 * React wrapper for <sakuga-tooltip>. Speech bubble tooltip with anime spring & puffs.
 */
export function SakugaTooltip({
  text = 'Helpful hint!',
  label = 'Help',
  children,
  style,
  className,
}) {
  return (
    <sakuga-tooltip
      text={text}
      label={label}
      class={className}
      style={style}
    >
      {children}
    </sakuga-tooltip>
  );
}
