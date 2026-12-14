"use client";

import { useActionState, useState } from "react";
import { ArrowRight, CircleAlert, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { login, type LoginState } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: LoginState = {};

// Shared look for the two dark input fields (room on the left for the icon)
const INPUT_STYLE =
  "h-12 rounded-xl border-white/12 bg-gym-charcoal pl-11 text-base text-white placeholder:text-gym-muted/70 focus-visible:border-gym-red focus-visible:ring-gym-red/30 md:text-base";

// `portal` is "member", "trainer" or "admin" – the server only lets in accounts with that role.
export function LoginForm({ portal }: { portal: string }) {
  // useActionState runs the `login` server action and gives back its result (e.g. an error)
  const [state, formAction, isPending] = useActionState(login, initialState);

  // Show or hide the typed password
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5">
      {/* Which portal this form belongs to */}
      <input type="hidden" name="portal" value={portal} />

      {/* Shown only after a failed login */}
      {state.error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-gym-red/40 bg-gym-red/10 px-4 py-3 text-sm font-medium text-red-200"
        >
          <CircleAlert aria-hidden className="size-4 shrink-0 text-gym-red-light" />
          {state.error}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-white">
          Email
        </Label>
        <div className="relative">
          <Mail
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gym-muted"
          />
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.email}
            required
            className={INPUT_STYLE}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-white">
          Password
        </Label>
        <div className="relative">
          <Lock
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gym-muted"
          />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            required
            className={`${INPUT_STYLE} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-gym-muted transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-gym-red/60 focus-visible:outline-none"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="h-12 w-full rounded-full bg-gym-red text-base font-semibold text-white hover:bg-gym-red-light"
      >
        {isPending ? "Logging in..." : "Log in"}
        {!isPending && <ArrowRight className="size-5" />}
      </Button>
    </form>
  );
}
