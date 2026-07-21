import * as React from "react";

export const medicalTokens: Record<string, unknown>;
export const medicalCssVariables: Record<string, string>;

export type MedicalVariant = "default" | "outlined" | "elevated" | "interactive" | "danger" | "warning" | "success" | "info";
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "warning";
export type AlertVariant = "info" | "success" | "warning" | "danger";
export type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "danger" | "info";

export function MedicalPage(props: React.HTMLAttributes<HTMLElement> & { bottomNavigation?: React.ReactNode }): React.ReactElement;
export function MedicalStepHeader(props: { step: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; badge?: React.ReactNode; status?: string; className?: string }): React.ReactElement;
export function MedicalCard(props: React.HTMLAttributes<HTMLElement> & { variant?: MedicalVariant; interactive?: boolean }): React.ReactElement;
export function MedicalSectionHeader(props: { title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }): React.ReactElement;
export function MedicalAccordion(props: { title: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean; className?: string }): React.ReactElement;
export function MedicalButton(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: "compact" | "default" | "large"; loading?: boolean; fullWidth?: boolean; icon?: React.ReactNode }): React.ReactElement;
export function MedicalInput(props: React.InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode; description?: React.ReactNode; unit?: React.ReactNode; error?: React.ReactNode; warning?: React.ReactNode }): React.ReactElement;
export function MedicalSelect(props: React.SelectHTMLAttributes<HTMLSelectElement> & { label: React.ReactNode; description?: React.ReactNode; error?: React.ReactNode; placeholder?: string }): React.ReactElement;
export function MedicalCheckbox(props: React.InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode; description?: React.ReactNode }): React.ReactElement;
export function MedicalCheckboxCard(props: React.InputHTMLAttributes<HTMLInputElement> & { title: React.ReactNode; description?: React.ReactNode; badge?: React.ReactNode }): React.ReactElement;
export function MedicalRadioGroup(props: React.FieldsetHTMLAttributes<HTMLFieldSetElement> & { label?: React.ReactNode }): React.ReactElement;
export function MedicalRadioCard(props: React.InputHTMLAttributes<HTMLInputElement> & { title: React.ReactNode; description?: React.ReactNode; name?: string; value?: string }): React.ReactElement;
export function MedicalAlert(props: { variant?: AlertVariant; title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; icon?: React.ReactNode; className?: string }): React.ReactElement;
export function MedicalBadge(props: { children: React.ReactNode; variant?: BadgeVariant; className?: string }): React.ReactElement;
export function MedicalDivider(props: { className?: string }): React.ReactElement;
export function MedicalProgress(props: { value?: number; max?: number; label?: React.ReactNode; className?: string }): React.ReactElement;
export function MedicalBottomNavigation(props: { onBack?: () => void; onReset?: () => void; onNext?: () => void; backDisabled?: boolean; nextDisabled?: boolean; nextLabel?: React.ReactNode; showBack?: boolean; showReset?: boolean; showNext?: boolean; className?: string }): React.ReactElement;
export function MedicalDialog(props: { open?: boolean; title: string; children?: React.ReactNode; onClose?: () => void; actions?: React.ReactNode; className?: string }): React.ReactElement | null;
export function MedicalEmptyState(props: { title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }): React.ReactElement;
export function MedicalSkeleton(props: { lines?: number; className?: string }): React.ReactElement;

