import React from "react";

const h = React.createElement;

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function variantClass(base, variant) {
  return `${base}--${variant || "default"}`;
}

export function MedicalPage({ children, className, bottomNavigation, ...props }) {
  return h(
    "main",
    { className: cx("medical-page", className), ...props },
    h("div", { className: "medical-page__content" }, children),
    bottomNavigation
  );
}

export function MedicalStepHeader({ step, title, description, badge, status, className }) {
  return h(
    "header",
    { className: cx("medical-step-header", status && `medical-step-header--${status}`, className) },
    h("div", { className: "medical-step-header__meta" },
      h("span", { className: "medical-step-header__step" }, step),
      badge ? h("span", { className: "medical-badge medical-badge--primary" }, badge) : null
    ),
    h("h2", { className: "medical-step-header__title" }, title),
    description ? h("p", { className: "medical-step-header__description" }, description) : null
  );
}

export function MedicalCard({ children, variant = "default", className, interactive = false, ...props }) {
  return h(
    "section",
    { className: cx("medical-card", variantClass("medical-card", variant), interactive && "medical-card--interactive", className), ...props },
    children
  );
}

export function MedicalSectionHeader({ title, description, action, className }) {
  return h(
    "div",
    { className: cx("medical-section-header", className) },
    h("div", { className: "medical-section-header__copy" },
      h("h3", { className: "medical-section-header__title" }, title),
      description ? h("p", { className: "medical-section-header__description" }, description) : null
    ),
    action ? h("div", { className: "medical-section-header__action" }, action) : null
  );
}

export function MedicalAccordion({ title, children, defaultOpen = false, className }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return h(
    "section",
    { className: cx("medical-accordion", open && "medical-accordion--open", className) },
    h(
      "button",
      {
        className: "medical-accordion__trigger",
        type: "button",
        "aria-expanded": open,
        onClick: () => setOpen(!open)
      },
      h("span", { className: "medical-accordion__title" }, title),
      h("span", { className: "medical-accordion__icon", "aria-hidden": "true" }, open ? "−" : "+")
    ),
    open ? h("div", { className: "medical-accordion__content" }, children) : null
  );
}

export function MedicalButton({ children, variant = "primary", size = "default", loading = false, disabled = false, fullWidth = false, icon, className, ...props }) {
  return h(
    "button",
    {
      className: cx("medical-button", variantClass("medical-button", variant), `medical-button--${size}`, fullWidth && "medical-button--full", className),
      type: props.type || "button",
      disabled: disabled || loading,
      ...props
    },
    icon ? h("span", { className: "medical-button__icon", "aria-hidden": "true" }, icon) : null,
    h("span", { className: "medical-button__label" }, loading ? "Loading..." : children)
  );
}

export function MedicalInput({ label, description, unit, error, warning, required, className, id, ...props }) {
  const inputId = id || React.useId();
  return h(
    "label",
    { className: cx("medical-field", error && "medical-field--error", warning && "medical-field--warning", className), htmlFor: inputId },
    h("span", { className: "medical-field__label" }, label, required ? h("span", { "aria-hidden": "true" }, " *") : null),
    description ? h("span", { className: "medical-field__description" }, description) : null,
    h("span", { className: "medical-input-wrap" },
      h("input", { id: inputId, className: "medical-input", "aria-invalid": Boolean(error), required, ...props }),
      unit ? h("span", { className: "medical-input__unit" }, unit) : null
    ),
    error ? h("span", { className: "medical-field__message" }, error) : warning ? h("span", { className: "medical-field__message" }, warning) : null
  );
}

export function MedicalSelect({ label, description, error, placeholder, children, className, id, ...props }) {
  const selectId = id || React.useId();
  return h(
    "label",
    { className: cx("medical-field", error && "medical-field--error", className), htmlFor: selectId },
    h("span", { className: "medical-field__label" }, label),
    description ? h("span", { className: "medical-field__description" }, description) : null,
    h("select", { id: selectId, className: "medical-select", "aria-invalid": Boolean(error), ...props },
      placeholder ? h("option", { value: "" }, placeholder) : null,
      children
    ),
    error ? h("span", { className: "medical-field__message" }, error) : null
  );
}

export function MedicalCheckbox({ label, description, className, ...props }) {
  return h(
    "label",
    { className: cx("medical-checkbox", className) },
    h("input", { className: "medical-checkbox__input", type: "checkbox", ...props }),
    h("span", { className: "medical-checkbox__copy" },
      h("span", { className: "medical-checkbox__label" }, label),
      description ? h("span", { className: "medical-checkbox__description" }, description) : null
    )
  );
}

export function MedicalCheckboxCard({ title, description, badge, checked, className, ...props }) {
  return h(
    "label",
    { className: cx("medical-choice-card", checked && "medical-choice-card--checked", className) },
    h("input", { className: "medical-choice-card__input", type: "checkbox", checked, ...props }),
    h("span", { className: "medical-choice-card__content" },
      h("span", { className: "medical-choice-card__title" }, title),
      description ? h("span", { className: "medical-choice-card__description" }, description) : null
    ),
    badge ? h("span", { className: "medical-badge medical-badge--warning" }, badge) : null
  );
}

export function MedicalRadioGroup({ label, children, className, ...props }) {
  return h("fieldset", { className: cx("medical-radio-group", className), ...props }, label ? h("legend", { className: "medical-radio-group__label" }, label) : null, children);
}

export function MedicalRadioCard({ title, description, name, value, checked, className, ...props }) {
  return h(
    "label",
    { className: cx("medical-choice-card", checked && "medical-choice-card--checked", className) },
    h("input", { className: "medical-choice-card__input", type: "radio", name, value, checked, ...props }),
    h("span", { className: "medical-choice-card__content" },
      h("span", { className: "medical-choice-card__title" }, title),
      description ? h("span", { className: "medical-choice-card__description" }, description) : null
    )
  );
}

export function MedicalAlert({ variant = "info", title, description, action, icon, className }) {
  const role = variant === "danger" || variant === "warning" ? "alert" : "status";
  return h(
    "div",
    { className: cx("medical-alert", variantClass("medical-alert", variant), className), role },
    icon ? h("span", { className: "medical-alert__icon", "aria-hidden": "true" }, icon) : null,
    h("div", { className: "medical-alert__copy" },
      title ? h("strong", { className: "medical-alert__title" }, title) : null,
      description ? h("p", { className: "medical-alert__description" }, description) : null
    ),
    action ? h("div", { className: "medical-alert__action" }, action) : null
  );
}

export function MedicalBadge({ children, variant = "neutral", className }) {
  return h("span", { className: cx("medical-badge", variantClass("medical-badge", variant), className) }, children);
}

export function MedicalDivider({ className }) {
  return h("hr", { className: cx("medical-divider", className) });
}

export function MedicalProgress({ value = 0, max = 100, label, className }) {
  const percent = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return h(
    "div",
    { className: cx("medical-progress", className) },
    label ? h("span", { className: "medical-progress__label" }, label) : null,
    h("div", { className: "medical-progress__track", role: "progressbar", "aria-valuenow": value, "aria-valuemin": 0, "aria-valuemax": max },
      h("div", { className: "medical-progress__bar", style: { width: `${percent}%` } })
    )
  );
}

export function MedicalBottomNavigation({ onBack, onReset, onNext, backDisabled, nextDisabled, nextLabel = "Next", showBack = true, showReset = true, showNext = true, className }) {
  return h(
    "nav",
    { className: cx("medical-bottom-navigation", className), "aria-label": "Step navigation" },
    showBack ? h(MedicalButton, { variant: "secondary", onClick: onBack, disabled: backDisabled }, "戻る") : null,
    showReset ? h(MedicalButton, { variant: "ghost", onClick: onReset }, "リセット") : null,
    showNext ? h(MedicalButton, { variant: "primary", onClick: onNext, disabled: nextDisabled }, nextLabel) : null
  );
}

export function MedicalDialog({ open, title, children, onClose, actions, className }) {
  if (!open) return null;
  return h(
    "div",
    { className: "medical-dialog-backdrop", role: "presentation" },
    h(
      "section",
      { className: cx("medical-dialog", className), role: "dialog", "aria-modal": "true", "aria-label": title },
      h("div", { className: "medical-dialog__header" },
        h("h2", { className: "medical-dialog__title" }, title),
        h("button", { className: "medical-dialog__close", type: "button", onClick: onClose, "aria-label": "Close dialog" }, "×")
      ),
      h("div", { className: "medical-dialog__body" }, children),
      actions ? h("div", { className: "medical-dialog__actions" }, actions) : null
    )
  );
}

export function MedicalEmptyState({ title, description, action, className }) {
  return h("section", { className: cx("medical-empty-state", className) }, h("h3", null, title), description ? h("p", null, description) : null, action);
}

export function MedicalSkeleton({ lines = 3, className }) {
  return h("div", { className: cx("medical-skeleton", className), "aria-hidden": "true" }, Array.from({ length: lines }, (_, index) => h("span", { key: index, className: "medical-skeleton__line" })));
}

