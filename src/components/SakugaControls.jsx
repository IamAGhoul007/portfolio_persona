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
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 2500,
        pointerEvents: 'auto',
      }}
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
    <sakuga-toggle
      ref={ref}
      label={label}
      checked={checked ? '' : undefined}
      disabled={disabled ? '' : undefined}
      class={compact ? 'p3-compact-toggle' : undefined}
      style={style}
    />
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
