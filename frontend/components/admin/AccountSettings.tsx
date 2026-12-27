'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ApiError, adminApi } from '@/lib/admin-api';
import { useToast } from '@/components/ui/Toast';
import { errorMessage } from './admin-form';
import { useAdminAccount } from './AdminAccountContext';
import { cn } from '@/lib/utils';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60';

type ProfileField = 'name' | 'email' | 'currentPassword';
type PasswordField = 'currentPassword' | 'newPassword' | 'confirmPassword';

function issuesToErrors<Field extends string>(
  error: unknown,
  fields: readonly Field[],
): Partial<Record<Field, string>> {
  const result: Partial<Record<Field, string>> = {};
  if (!(error instanceof ApiError) || !error.issues) return result;

  for (const issue of error.issues) {
    if (fields.includes(issue.field as Field)) {
      result[issue.field as Field] = issue.message;
    }
  }
  return result;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-red-400">
      <i className="fas fa-circle-exclamation mr-1" />
      {message}
    </p>
  );
}

function PasswordInput({
  id,
  label,
  value,
  autoComplete,
  placeholder,
  error,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  autoComplete: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inputClass, 'pr-11', error && 'border-red-500/60')}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute inset-y-0 right-0 flex items-center px-3.5 text-gray-400 transition hover:text-brand-400"
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          <i className={visible ? 'fas fa-eye-slash' : 'fas fa-eye'} />
        </button>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function AccountSettings() {
  const { admin, setAdmin } = useAdminAccount();
  const toast = useToast();

  const [name, setName] = useState(admin.name);
  const [email, setEmail] = useState(admin.email);
  const [profilePassword, setProfilePassword] = useState('');
  const [profileErrors, setProfileErrors] = useState<Partial<Record<ProfileField, string>>>({});
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordErrors, setPasswordErrors] = useState<
    Partial<Record<PasswordField, string>>
  >({});
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    setName(admin.name);
    setEmail(admin.email);
  }, [admin.name, admin.email]);

  function clearProfileFieldError(field: ProfileField) {
    setProfileError('');
    setProfileErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function clearPasswordFieldError(field: PasswordField) {
    setPasswordError('');
    setPasswordErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: Partial<Record<ProfileField, string>> = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) errors.name = 'Name is required';
    if (!trimmedEmail) errors.email = 'Gmail / email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address';
    }
    if (!profilePassword) {
      errors.currentPassword = 'Enter your current password to confirm these changes';
    }

    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }

    setSavingProfile(true);
    setProfileError('');
    setProfileErrors({});

    try {
      const updated = await adminApi.updateAccount({
        name: trimmedName,
        email: trimmedEmail.toLowerCase(),
        currentPassword: profilePassword,
      });
      setAdmin(updated);
      setName(updated.name);
      setEmail(updated.email);
      setProfilePassword('');
      toast.success('Account updated', 'Your name and sign-in email have been saved.');
    } catch (error) {
      const fieldErrors = issuesToErrors(error, [
        'name',
        'email',
        'currentPassword',
      ] as const);
      const message = errorMessage(error);
      if (Object.keys(fieldErrors).length > 0) {
        setProfileErrors(fieldErrors);
        toast.error('Check the highlighted fields', message);
      } else {
        setProfileError(message);
        toast.error('Could not update account', message);
      }
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: Partial<Record<PasswordField, string>> = {};

    if (!currentPassword) errors.currentPassword = 'Enter your current password';
    if (!newPassword) errors.newPassword = 'Enter a new password';
    else if (newPassword.length < 8) {
      errors.newPassword = 'Use at least 8 characters';
    } else if (newPassword === currentPassword) {
      errors.newPassword = 'Choose a password different from the current one';
    }
    if (!confirmPassword) errors.confirmPassword = 'Confirm your new password';
    else if (confirmPassword !== newPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setSavingPassword(true);
    setPasswordError('');
    setPasswordErrors({});

    try {
      await adminApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success(
        'Password changed',
        'Other signed-in sessions have been signed out for security.',
      );
    } catch (error) {
      const fieldErrors = issuesToErrors(error, [
        'currentPassword',
        'newPassword',
      ] as const);
      const message = errorMessage(error);
      if (Object.keys(fieldErrors).length > 0) {
        setPasswordErrors(fieldErrors);
        toast.error('Check the highlighted fields', message);
      } else {
        setPasswordError(message);
        toast.error('Could not change password', message);
      }
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <section
      id="account-settings"
      className="admin-enter scroll-mt-24 glass rounded-2xl p-4 sm:p-6"
      style={{ animationDelay: '280ms' }}
    >
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-sm text-white">
          <i className="fas fa-user-gear" />
        </span>
        <div className="min-w-0">
          <h2 className="break-words text-base font-semibold sm:text-lg">Account settings</h2>
          <p className="mt-0.5 break-words text-xs leading-relaxed text-gray-400">
            Change the name, Gmail address and password you use to sign in to this dashboard.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <form onSubmit={handleProfileSubmit} noValidate className="min-w-0 space-y-4">
          <div>
            <h3 className="text-sm font-semibold">Admin details</h3>
            <p className="mt-0.5 text-[11px] text-gray-500">
              Confirm with your current password before saving changes.
            </p>
          </div>

          <div>
            <label
              htmlFor="account-name"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400"
            >
              Name
            </label>
            <input
              id="account-name"
              type="text"
              value={name}
              autoComplete="name"
              disabled={savingProfile}
              aria-invalid={profileErrors.name ? true : undefined}
              onChange={(event) => {
                setName(event.target.value);
                clearProfileFieldError('name');
              }}
              className={cn(inputClass, profileErrors.name && 'border-red-500/60')}
              placeholder="Your name"
            />
            <FieldError message={profileErrors.name} />
          </div>

          <div>
            <label
              htmlFor="account-email"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400"
            >
              Gmail / Email
            </label>
            <input
              id="account-email"
              type="email"
              value={email}
              autoComplete="email"
              disabled={savingProfile}
              aria-invalid={profileErrors.email ? true : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                clearProfileFieldError('email');
              }}
              className={cn(inputClass, profileErrors.email && 'border-red-500/60')}
              placeholder="you@gmail.com"
            />
            <FieldError message={profileErrors.email} />
          </div>

          <PasswordInput
            id="account-current-password"
            label="Current password"
            value={profilePassword}
            autoComplete="current-password"
            placeholder="Confirm with your current password"
            disabled={savingProfile}
            error={profileErrors.currentPassword}
            onChange={(value) => {
              setProfilePassword(value);
              clearProfileFieldError('currentPassword');
            }}
          />

          {profileError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              <i className="fas fa-exclamation-circle mr-2" />
              {profileError}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={savingProfile}
            className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-slate-50 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <i className={cn('fas', savingProfile ? 'fa-spinner fa-spin' : 'fa-floppy-disk')} />
            {savingProfile ? 'Saving...' : 'Save details'}
          </button>
        </form>

        <form
          onSubmit={handlePasswordSubmit}
          noValidate
          className="min-w-0 space-y-4 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0"
        >
          <div>
            <h3 className="text-sm font-semibold">Change password</h3>
            <p className="mt-0.5 text-[11px] text-gray-500">
              Use at least 8 characters. Other active sessions will be signed out.
            </p>
          </div>

          <PasswordInput
            id="password-current"
            label="Current password"
            value={currentPassword}
            autoComplete="current-password"
            disabled={savingPassword}
            error={passwordErrors.currentPassword}
            onChange={(value) => {
              setCurrentPassword(value);
              clearPasswordFieldError('currentPassword');
            }}
          />

          <PasswordInput
            id="password-new"
            label="New password"
            value={newPassword}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            disabled={savingPassword}
            error={passwordErrors.newPassword}
            onChange={(value) => {
              setNewPassword(value);
              clearPasswordFieldError('newPassword');
            }}
          />

          <PasswordInput
            id="password-confirm"
            label="Confirm new password"
            value={confirmPassword}
            autoComplete="new-password"
            placeholder="Repeat your new password"
            disabled={savingPassword}
            error={passwordErrors.confirmPassword}
            onChange={(value) => {
              setConfirmPassword(value);
              clearPasswordFieldError('confirmPassword');
            }}
          />

          {passwordError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              <i className="fas fa-exclamation-circle mr-2" />
              {passwordError}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={savingPassword}
            className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-slate-50 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <i className={cn('fas', savingPassword ? 'fa-spinner fa-spin' : 'fa-key')} />
            {savingPassword ? 'Updating...' : 'Update password'}
          </button>
        </form>
      </div>
    </section>
  );
}
