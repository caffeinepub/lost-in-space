import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormState = "idle" | "loading" | "success" | "error";

export function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [motivation, setMotivation] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus first interactive element on open
  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;

    setFormState("loading");
    setErrorMessage("");

    try {
      await actor.submitApplication(
        name.trim(),
        email.trim(),
        motivation.trim(),
      );
      setFormState("success");
    } catch (err) {
      console.error("Application error:", err);
      setErrorMessage("Something went wrong. Please try again.");
      setFormState("error");
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form after animation
    setTimeout(() => {
      setName("");
      setEmail("");
      setMotivation("");
      setFormState("idle");
      setErrorMessage("");
    }, 200);
  };

  const handleReset = () => {
    setFormState("idle");
    setErrorMessage("");
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) handleClose();
  };

  return (
    <>
      {/* Backdrop + centering wrapper */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        onClick={handleBackdropClick}
        onKeyUp={(e) => {
          if (e.key === "Escape") handleClose();
        }}
      >
        {/* Modal dialog */}
        <dialog
          open
          data-ocid="apply_modal.dialog"
          aria-labelledby="modal-title"
          className="relative w-full max-w-lg rounded-2xl glass-card p-8 shadow-glow-primary m-0 border-0"
          style={{ background: "oklch(0.10 0.015 270 / 0.97)" }}
        >
          {/* Close button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            data-ocid="apply_modal.close_button"
            className="absolute right-4 top-4 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Research Paper Circle
            </div>
            <h2
              id="modal-title"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Apply to Join
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tell us a bit about yourself and why you're interested.
            </p>
          </div>

          {/* Success state */}
          {formState === "success" && (
            <div
              data-ocid="apply_modal.success_state"
              className="flex flex-col items-center gap-4 py-8 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                <CheckCircle2 className="h-8 w-8 text-green-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Application Submitted!
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  We'll be in touch soon. Welcome to Lost in Space.
                </p>
              </div>
              <Button
                type="button"
                onClick={handleClose}
                className="mt-2 bg-primary/20 text-primary-foreground hover:bg-primary/30"
              >
                Close
              </Button>
            </div>
          )}

          {/* Error state */}
          {formState === "error" && (
            <div
              data-ocid="apply_modal.error_state"
              className="mb-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div className="flex-1">
                <p className="text-sm text-destructive">{errorMessage}</p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-muted-foreground underline hover:text-foreground"
              >
                Try again
              </button>
            </div>
          )}

          {/* Form */}
          {formState !== "success" && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="apply-name"
                  className="text-sm font-medium text-foreground"
                >
                  Full Name
                </Label>
                <Input
                  id="apply-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  data-ocid="apply_modal.name.input"
                  autoComplete="name"
                  className="border-border bg-input/50 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="apply-email"
                  className="text-sm font-medium text-foreground"
                >
                  Email Address
                </Label>
                <Input
                  id="apply-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  data-ocid="apply_modal.email.input"
                  autoComplete="email"
                  className="border-border bg-input/50 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
                />
              </div>

              {/* Motivation */}
              <div className="space-y-2">
                <Label
                  htmlFor="apply-motivation"
                  className="text-sm font-medium text-foreground"
                >
                  Why are you interested?
                </Label>
                <Textarea
                  id="apply-motivation"
                  placeholder="Tell us what draws you to space science and research..."
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  data-ocid="apply_modal.motivation.textarea"
                  rows={4}
                  className="resize-none border-border bg-input/50 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
                />
              </div>

              {/* Loading state indicator */}
              {formState === "loading" && (
                <div
                  data-ocid="apply_modal.loading_state"
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting your application…
                </div>
              )}

              {/* Submit button */}
              <Button
                type="submit"
                disabled={
                  formState === "loading" || !name || !email || !motivation
                }
                data-ocid="apply_modal.submit.submit_button"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          )}
        </dialog>
      </div>
    </>
  );
}
