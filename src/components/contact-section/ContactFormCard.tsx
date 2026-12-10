import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, MessageSquare, Send, User } from "lucide-react";

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INQUIRY_TOPICS = [
  "Backend API",
  "System Design",
  "Full-Time Role",
  "Freelance",
] as const;

export function ContactFormCard() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormState>({
    name: "",
    email: "",
    topic: INQUIRY_TOPICS[0],
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // Connect backend/email endpoint here when ready
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        topic: INQUIRY_TOPICS[0],
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="gsap-contact-right relative p-2">
      {/* Corner HUD Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-primary"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-2 border-b-2 border-primary"
      />

      {/* Chamfered Gradient Border Wrapper */}
      <div className="about-chamfer-clip bg-linear-to-br from-primary via-border to-primary/40 p-[1.5px]">
        <div className="about-chamfer-clip bg-background text-card-foreground">
          <div className="bg-muted/35 p-5 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex min-h-95 flex-col items-center justify-center py-10 text-center"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center border border-primary/40 bg-primary/10 text-primary">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Transmission Complete
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                    Message Sent
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Thanks for reaching out. Your inquiry has been received and
                    I&apos;ll get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 border border-border bg-background px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
                    <div>
                      <h3 className="mt-0.5 text-xl font-bold tracking-tight text-foreground">
                        Send a Message
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      Response within 24h
                    </span>
                  </div>

                  {/* Topic Selector */}
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      Topic
                    </p>
                    <div
                      role="group"
                      aria-label="Select inquiry topic"
                      className="flex flex-wrap gap-2"
                    >
                      {INQUIRY_TOPICS.map((topic) => {
                        const isSelected = formData.topic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, topic }))
                            }
                            aria-pressed={isSelected}
                            className={`border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                              isSelected
                                ? "border-primary bg-primary/15 font-semibold text-foreground"
                                : "border-border bg-background/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                      >
                        Your Name
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-input bg-background py-2.5 pr-4 pl-10 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-input bg-background py-2.5 pr-4 pl-10 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                    >
                      Project Details
                    </label>
                    <div className="relative">
                      <MessageSquare
                        className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell me about your backend requirements, timeline, or role..."
                        className="w-full resize-none rounded-lg border border-input bg-background py-3 pr-4 pl-10 text-sm text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={
                      prefersReducedMotion ? undefined : { scale: 1.01 }
                    }
                    whileTap={
                      prefersReducedMotion ? undefined : { scale: 0.99 }
                    }
                    className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
                  >
                    <span>
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </span>
                    <Send
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.button>

                  {status === "error" && (
                    <p className="text-center text-xs text-destructive">
                      Something went wrong. Please try again later.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
