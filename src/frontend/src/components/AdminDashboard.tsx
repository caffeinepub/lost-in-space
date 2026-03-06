import type { Application } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  FileText,
  Loader2,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";

// ─────────────────────────────────────────────
// Copy-to-clipboard button
// ─────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy email"
      className="ml-2 inline-flex items-center justify-center rounded-md p-1 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-400" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

// ─────────────────────────────────────────────
// Application card
// ─────────────────────────────────────────────
function ApplicationCard({
  application,
  index,
}: {
  application: Application;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const ocid = `admin.application.item.${index}` as const;

  return (
    <article
      data-ocid={ocid}
      className="glass-card group rounded-2xl p-6 transition-all hover:border-primary/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Name */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display text-sm font-bold text-primary">
              {application.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-display text-base font-semibold text-foreground truncate">
              {application.name}
            </h3>
          </div>

          {/* Email */}
          <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
            <Mail className="h-3.5 w-3.5 shrink-0 text-primary/60" />
            <span className="truncate">{application.email}</span>
            <CopyButton text={application.email} />
          </div>
        </div>

        <Badge className="shrink-0 border-primary/30 bg-primary/10 text-primary text-xs">
          Applicant
        </Badge>
      </div>

      {/* Motivation */}
      <div className="mt-4">
        <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground/60">
          Motivation
        </p>
        <p
          className={`text-sm leading-relaxed text-muted-foreground transition-all ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {application.motivation}
        </p>
        {application.motivation.length > 180 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-1.5 text-xs font-medium text-primary/70 hover:text-primary transition-colors"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────
// Loading skeleton
// ─────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div data-ocid="admin.applications.loading_state" className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-4 w-40 rounded" />
          </div>
          <Skeleton className="h-3 w-56 rounded" />
          <Skeleton className="h-12 w-full rounded" />
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// Empty state
// ─────────────────────────────────────────────
function EmptyState() {
  return (
    <div
      data-ocid="admin.applications.empty_state"
      className="glass-card flex flex-col items-center gap-4 rounded-2xl py-16 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
        <FileText className="h-7 w-7 text-primary/60" />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground">
          No applications yet
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Applications submitted via the Google Form will appear here once
          synced.
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Error state
// ─────────────────────────────────────────────
function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      data-ocid="admin.applications.error_state"
      className="glass-card flex flex-col items-center gap-4 rounded-2xl py-12 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
        <AlertCircle className="h-6 w-6 text-destructive" />
      </div>
      <div>
        <h3 className="font-display text-base font-semibold text-foreground">
          Failed to load applications
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          There was a problem fetching the data.
        </p>
      </div>
      <Button
        type="button"
        onClick={onRetry}
        data-ocid="admin.applications.secondary_button"
        className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
      >
        Try again
      </Button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Login prompt
// ─────────────────────────────────────────────
function LoginPrompt() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-card w-full max-w-md rounded-2xl p-10 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
          <Lock className="h-7 w-7 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Admin Access
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Log in with Internet Identity to access the Lost in Space admin
          dashboard.
        </p>
        <Button
          type="button"
          onClick={login}
          disabled={isLoggingIn}
          data-ocid="admin.login.primary_button"
          className="mt-8 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-glow-primary"
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Connecting…
            </>
          ) : (
            <>
              <ShieldCheck className="mr-2 h-4 w-4" />
              Log in as Admin
            </>
          )}
        </Button>
        <button
          type="button"
          onClick={() => {
            window.location.hash = "";
          }}
          data-ocid="admin.back.link"
          className="mt-5 flex items-center gap-1.5 mx-auto text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to site
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Access denied
// ─────────────────────────────────────────────
function AccessDenied({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-card w-full max-w-md rounded-2xl p-10 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
          <AlertCircle className="h-7 w-7 text-destructive" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Access Denied
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your account does not have permission to access the admin dashboard.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Button
            type="button"
            onClick={onLogout}
            data-ocid="admin.access_denied.secondary_button"
            className="w-full rounded-full border border-border/60 bg-transparent text-muted-foreground hover:bg-white/5"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>
          <button
            type="button"
            onClick={() => {
              window.location.hash = "";
            }}
            className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors"
          >
            Back to site
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Applications list (authenticated + admin)
// ─────────────────────────────────────────────
function ApplicationsList() {
  const { actor, isFetching: actorFetching } = useActor();
  const { clear, identity } = useInternetIdentity();

  const {
    data: applications,
    isLoading,
    isError,
    refetch,
  } = useQuery<Application[]>({
    queryKey: ["admin-applications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getApplications();
    },
    enabled: !!actor && !actorFetching,
  });

  const principal = identity?.getPrincipal().toString() ?? "";
  // Truncate principal for display
  const shortPrincipal =
    principal.length > 20
      ? `${principal.slice(0, 10)}…${principal.slice(-6)}`
      : principal;

  return (
    <div className="min-h-screen">
      {/* Admin header */}
      <header className="sticky top-0 z-40 border-b border-border/50 nav-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                window.location.hash = "";
              }}
              data-ocid="admin.back.link"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to site</span>
            </button>
            <span className="text-border/60">|</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-display text-sm font-semibold text-foreground">
                Admin Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {principal && (
              <span className="hidden text-xs text-muted-foreground/60 sm:block font-mono">
                {shortPrincipal}
              </span>
            )}
            <Button
              type="button"
              onClick={clear}
              data-ocid="admin.logout.button"
              className="rounded-full border border-border/60 bg-transparent px-4 py-1.5 text-xs text-muted-foreground hover:bg-white/5 hover:text-foreground"
            >
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Log out
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Page title */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
            Lost in Space
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Applications
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Research Paper Circle — submitted applications
              </p>
            </div>

            {!isLoading && !isError && applications && (
              <div
                data-ocid="admin.stats.card"
                className="glass-card flex items-center gap-3 rounded-xl px-5 py-3 shrink-0"
              >
                <Users className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xl font-display font-bold text-foreground leading-none">
                    {applications.length}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">total</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        {isLoading || actorFetching ? (
          <LoadingSkeleton />
        ) : isError ? (
          <ErrorState onRetry={() => void refetch()} />
        ) : !applications || applications.length === 0 ? (
          <EmptyState />
        ) : (
          <div
            data-ocid="admin.applications.list"
            className="grid gap-4 sm:grid-cols-2"
          >
            {applications.map((app, i) => (
              <ApplicationCard
                key={`${app.email}-${i}`}
                application={app}
                index={i + 1}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ─────────────────────────────────────────────
// Admin Dashboard root
// ─────────────────────────────────────────────
export default function AdminDashboard() {
  const { identity, isInitializing, clear } = useInternetIdentity();
  const isLoggedIn = !!identity;

  // While auth client is initializing, show a brief loading screen
  if (isInitializing) {
    return (
      <div
        data-ocid="admin.loading_state"
        className="flex min-h-screen items-center justify-center"
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Initializing…</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginPrompt />;
  }

  // For this app there's no server-side role check — whoever logs in is treated
  // as admin (the canister enforces access control on getApplications).
  // If the canister rejects the call, the error state handles it gracefully.
  // If you want a principal-based allow-list, add it here.
  const isAdmin = isLoggedIn;

  if (!isAdmin) {
    return <AccessDenied onLogout={clear} />;
  }

  return <ApplicationsList />;
}
