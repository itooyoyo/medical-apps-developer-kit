# Medical UI Component Guide

Dr. Ito Medical Apps で共通利用する React UI components のガイドです。

このデザインシステムは、医療者がスマートフォンで迷わず入力・判断できることを優先します。単なるCSSコピーではなく、Design Token、アクセシビリティ、レスポンシブ要件を含む再利用可能なUI基盤として管理します。

## Import

```js
import {
  MedicalPage,
  MedicalStepHeader,
  MedicalCard,
  MedicalAccordion,
  MedicalButton,
  MedicalInput,
  MedicalSelect,
  MedicalCheckbox,
  MedicalCheckboxCard,
  MedicalRadioGroup,
  MedicalRadioCard,
  MedicalAlert,
  MedicalBadge,
  MedicalBottomNavigation,
  MedicalDialog
} from "@dr-ito/medical-apps-developer-kit";

import "@dr-ito/medical-apps-developer-kit/styles.css";
```

## Design Tokens

Tokens are exported from `src/medical-ui/tokens.js` and are mirrored in CSS variables.

### Color

- `background`
- `surface`
- `surfaceElevated`
- `surfaceMuted`
- `textPrimary`
- `textSecondary`
- `textMuted`
- `textInverse`
- `border`
- `borderStrong`
- `focusRing`
- `primary`
- `primaryHover`
- `primaryMuted`
- `success`
- `successMuted`
- `warning`
- `warningMuted`
- `danger`
- `dangerMuted`
- `info`
- `infoMuted`
- `disabled`
- `overlay`

### Spacing

- `2`
- `4`
- `8`
- `12`
- `16`
- `20`
- `24`
- `32`
- `40`
- `48`

### Radius

- `small`
- `medium`
- `large`
- `full`

### Typography

- `caption`
- `bodySmall`
- `body`
- `bodyLarge`
- `label`
- `headingSmall`
- `headingMedium`
- `headingLarge`
- `stepLabel`

### Component Sizes

- `inputHeight`
- `buttonHeight`
- `compactButtonHeight`
- `bottomNavigationHeight`
- `iconSmall`
- `iconMedium`
- `iconLarge`

## Components

### MedicalPage

Purpose: Manages max width, mobile side padding, safe-area spacing, bottom navigation spacing, and horizontal overflow prevention.

Recommended use: Wrap each app step screen with `MedicalPage`.

Avoid: Adding page-level `position:absolute` or fixed widths that create horizontal scroll.

### MedicalStepHeader

Purpose: Shows step label, title, description, badge, and status without turning the step explanation into a card.

Props: `step`, `title`, `description`, `badge`, `status`.

Responsive note: Titles and descriptions must wrap naturally at 320px.

### MedicalCard

Purpose: Frames only important information such as inputs, diagnostic results, and Red Flag content.

Variants: `default`, `outlined`, `elevated`, `interactive`, `danger`, `warning`, `success`, `info`.

Avoid: Creating a card for every explanation paragraph.

### MedicalSectionHeader

Purpose: Provides a compact section title, description, and optional right-side action.

Recommended use: Pair with accordions, candidate disease groups, or test summary sections.

### MedicalAccordion

Purpose: Shows progressive disclosure for details such as treatment notes, references, and long explanations.

Accessibility: Uses a button trigger and `aria-expanded`.

### MedicalButton

Variants: `primary`, `secondary`, `outline`, `ghost`, `danger`, `warning`.

Sizes: `compact`, `default`, `large`.

Requirements: Buttons keep a minimum 44px tap target.

### MedicalInput

Purpose: Labelled medical input with description, unit, error, warning, required, disabled, and numeric input support.

Accessibility: Label and input are associated.

### MedicalSelect

Purpose: Labelled select field with placeholder, description, and error display.

### MedicalCheckbox

Purpose: Compact checkbox row for long Japanese labels.

Requirements:

- Checkbox remains left aligned.
- Text wraps on the right.
- Text container uses `min-width: 0`.
- No vertical writing or one-character-per-line wrapping at 320px.

### MedicalCheckboxCard

Purpose: Large tappable checkbox card for symptom, Red Flag, or clinical finding choices.

States: default, selected, disabled.

### MedicalRadioGroup

Purpose: Accessible grouped radio choices.

### MedicalRadioCard

Purpose: Compact large-tap radio choice for mobile clinical workflows.

Recommended use: Severity, likelihood, category, or organ-system choices.

### MedicalAlert

Variants: `info`, `success`, `warning`, `danger`.

Recommended severity:

- `info`: general supplemental information
- `warning`: requires re-check or caution
- `danger`: emergency evaluation or major risk

### MedicalBadge

Variants: `neutral`, `primary`, `success`, `warning`, `danger`, `info`.

### MedicalDivider

Purpose: Low-emphasis separation when whitespace alone is insufficient.

### MedicalProgress

Purpose: Compact step progress or completion status.

### MedicalBottomNavigation

Purpose: Fixed bottom navigation with back, reset, and next actions.

Requirements:

- Do not use `position:absolute`.
- Support `safe-area-inset-bottom`.
- Keep three buttons visible at 320px.
- Do not hide content; pair with `MedicalPage`.
- Reset button remains visible when requested.
- Avoid horizontal scroll.

### MedicalDialog

Purpose: Reset confirmation and important action confirmation.

Accessibility: Uses `role="dialog"` and `aria-modal`.

### MedicalEmptyState

Purpose: Short empty or not-yet-selected state.

### MedicalSkeleton

Purpose: Loading placeholder.

## Responsive Checklist

Check these widths:

- 320px
- 360px
- 375px
- 390px
- 430px
- 768px
- 1024px and above

Required:

- No horizontal scroll.
- Japanese labels do not become vertical writing.
- Text does not wrap one character per line.
- Cards do not overflow the viewport.
- Checkbox and label do not overlap.
- Fixed bottom navigation does not hide inputs.
- Reset button remains visible.
- iPhone safe-area is supported.
- Long Japanese titles wrap naturally.

Avoid:

- Unnecessary `position:absolute`
- Fixed width
- Excessive `min-width`
- Overuse of `whitespace-nowrap`
- `w-fit` on text containers
- `writing-mode`
- Hiding content with `overflow`

## Accessibility Checklist

- Associate every label with its input.
- Add proper button `type`.
- Use `aria-expanded` for accordions.
- Use appropriate alert roles.
- Support keyboard operation.
- Show `focus-visible`.
- Do not communicate state by color alone.
- Maintain sufficient contrast.
- Keep tap targets large enough.

## Medical Examples

### Red Flag

```jsx
<MedicalAlert
  variant="danger"
  title="Red Flag"
  description="ショック、意識障害、呼吸不全を伴う場合は緊急評価を検討してください。"
/>
```

### Compact Clinical Choice

```jsx
<MedicalCheckbox
  label="発熱と腰背部痛があり、化膿性脊椎炎を考慮する"
  description="尿路感染だけで説明できるか再確認してください。"
/>
```

### Bottom Navigation

```jsx
<MedicalPage
  bottomNavigation={
    <MedicalBottomNavigation
      onBack={handleBack}
      onReset={handleReset}
      onNext={handleNext}
      nextLabel="次へ"
    />
  }
>
  <MedicalStepHeader
    step="Step 2"
    title="症候を選択"
    description="当てはまる所見を選択してください。"
  />
</MedicalPage>
```

