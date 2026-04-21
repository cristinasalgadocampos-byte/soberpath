import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, r as reactExports, B as Button, R as RefreshCw, L as Link, S as Sparkles } from "./index-C9BInxHm.js";
import { u as useAddAddiction, B as Badge, a as useLogRelapse, b as useAddictions, S as Skeleton } from "./badge-DrYe7gcf.js";
import { R as Root, C as Content, a as Close, X, T as Title, D as Description, P as Portal, O as Overlay, L as Label, I as Input, u as ue, b as Plus } from "./index-F8ZTsS-E.js";
import { s as streakDaysFromStart, n as nsToDate, M as MILESTONES, f as formatDate } from "./types-bqx1HpKh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 2v8", key: "1q4o3n" }],
  ["path", { d: "m4.93 10.93 1.41 1.41", key: "2a7f42" }],
  ["path", { d: "M2 18h2", key: "j10viu" }],
  ["path", { d: "M20 18h2", key: "wocana" }],
  ["path", { d: "m19.07 10.93-1.41 1.41", key: "15zs5n" }],
  ["path", { d: "M22 22H2", key: "19qnx5" }],
  ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }],
  ["path", { d: "M16 18a4 4 0 0 0-8 0", key: "1lzouq" }]
];
const Sunrise = createLucideIcon("sunrise", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogFooter({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description,
    {
      "data-slot": "dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
const ADDICTION_SUGGESTIONS = [
  "Smoking",
  "Alcohol",
  "Vaping",
  "Sugar",
  "Social Media",
  "Gambling",
  "Caffeine"
];
function AddAddictionModal({
  open,
  onOpenChange
}) {
  const [name, setName] = reactExports.useState("");
  const addAddiction = useAddAddiction();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await addAddiction.mutateAsync({ name: trimmed });
      ue.success(`"${trimmed}" tracker added! Your journey starts now.`);
      setName("");
      onOpenChange(false);
    } catch {
      ue.error("Could not add tracker. Please try again.");
    }
  };
  const handleSuggestion = (s) => setName(s);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "add-addiction.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl", children: "Track a New Journey" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "text-muted-foreground text-sm", children: "Name what you're moving away from. Your streak starts from today." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addiction-name", className: "text-sm font-medium", children: "What are you overcoming?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "addiction-name",
            placeholder: "e.g. Smoking, Alcohol…",
            value: name,
            onChange: (e) => setName(e.target.value),
            autoFocus: true,
            "data-ocid": "add-addiction.input",
            className: "text-base"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ADDICTION_SUGGESTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => handleSuggestion(s),
          className: "px-2.5 py-1 rounded-full text-xs font-body font-medium bg-muted text-muted-foreground hover:bg-primary/15 hover:text-primary transition-smooth border border-border hover:border-primary/40",
          children: s
        },
        s
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => onOpenChange(false),
            "data-ocid": "add-addiction.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: !name.trim() || addAddiction.isPending,
            "data-ocid": "add-addiction.submit_button",
            children: addAddiction.isPending ? "Adding…" : "Start Tracking"
          }
        )
      ] })
    ] })
  ] }) });
}
function MilestoneBadge({
  milestone,
  earned,
  celebrating = false,
  daysUntil,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "relative flex flex-col items-center gap-1 rounded-xl px-3 py-2.5 text-center transition-smooth",
        earned ? "bg-accent/15 border border-accent/40 milestone-glow" : "bg-muted/50 border border-border",
        celebrating && "animate-pulse-glow",
        className
      ),
      title: earned ? `${milestone.label} milestone achieved!` : daysUntil !== void 0 ? `${daysUntil} days to go` : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "text-xl leading-none transition-smooth",
              earned ? "opacity-100" : "opacity-30 grayscale"
            ),
            "aria-hidden": "true",
            children: milestone.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "text-xs font-semibold font-body uppercase tracking-wide leading-none",
              earned ? "text-accent" : "text-muted-foreground"
            ),
            children: milestone.label
          }
        ),
        !earned && daysUntil !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground leading-none mt-0.5", children: [
          daysUntil,
          "d away"
        ] }),
        earned && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full flex items-center justify-center",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "svg",
              {
                viewBox: "0 0 10 10",
                className: "w-2.5 h-2.5 fill-accent-foreground",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M1.5 5L4 7.5L8.5 2.5",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    fill: "none",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              }
            )
          }
        )
      ]
    }
  );
}
function AddictionCard({
  addiction,
  index,
  onRelapse
}) {
  const days = streakDaysFromStart(addiction.streakStart);
  const startDate = nsToDate(addiction.streakStart);
  const [celebrating, setCelebrating] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const newMilestone = MILESTONES.some((m) => m.days === days);
    if (newMilestone) {
      setCelebrating(true);
      const t = setTimeout(() => setCelebrating(false), 5e3);
      return () => clearTimeout(t);
    }
  }, [days]);
  const earnedMilestones = MILESTONES.filter((m) => days >= m.days);
  const nextMilestone = MILESTONES.find((m) => days < m.days);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: cn(
        "group relative overflow-hidden rounded-2xl bg-card border border-border elevation-card transition-smooth",
        "hover:elevation-modal hover:-translate-y-0.5",
        celebrating && "ring-2 ring-accent/50"
      ),
      "data-ocid": `addiction.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-x-0 top-0 h-20 gradient-teal-subtle pointer-events-none",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground truncate leading-tight", children: addiction.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1 text-muted-foreground text-xs font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CalendarDays,
                  {
                    className: "w-3.5 h-3.5 shrink-0",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Since ",
                  formatDate(startDate)
                ] })
              ] })
            ] }),
            celebrating && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "bg-accent/20 text-accent border-accent/40 text-xs font-semibold shrink-0 animate-fade-in",
                children: "🎉 Milestone!"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-display-hero text-primary tabular-nums",
                "aria-label": `${days} days sober`,
                children: days
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-2 flex flex-col", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest leading-none", children: "days" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body mt-1 leading-none", children: "sober" })
            ] })
          ] }),
          MILESTONES.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: MILESTONES.map((milestone) => {
            var _a;
            const earned = days >= milestone.days;
            const daysUntil = earned ? void 0 : milestone.days - days;
            const isCelebrating = celebrating && ((_a = earnedMilestones[earnedMilestones.length - 1]) == null ? void 0 : _a.kind) === milestone.kind;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              MilestoneBadge,
              {
                milestone,
                earned,
                celebrating: isCelebrating,
                daysUntil
              },
              milestone.kind
            );
          }) }),
          nextMilestone && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
            "Next:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: nextMilestone.label }),
            " ",
            "in ",
            nextMilestone.days - days,
            " day",
            nextMilestone.days - days !== 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1 border-t border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5 text-xs h-8 px-3",
                onClick: () => onRelapse(addiction),
                "data-ocid": `addiction.relapse_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                  "Mark Relapse"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/history/$id",
                params: { id: addiction.id.toString() },
                className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth font-medium",
                "data-ocid": `addiction.history_link.${index}`,
                children: [
                  "History",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function EncouragementBanner({
  message,
  isRelapse = false,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "relative overflow-hidden rounded-2xl px-5 py-4 flex items-start gap-3 animate-fade-up",
        isRelapse ? "bg-destructive/10 border border-destructive/25" : "bg-primary/10 border border-primary/25",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute inset-0 pointer-events-none",
              isRelapse ? "gradient-amber-subtle" : "gradient-teal-subtle"
            ),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
              isRelapse ? "bg-destructive/20" : "bg-primary/20"
            ),
            "aria-hidden": "true",
            children: isRelapse ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🌅" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Sparkles,
              {
                className: cn(
                  "w-4 h-4",
                  isRelapse ? "text-destructive" : "text-primary"
                ),
                "aria-hidden": "true"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "relative text-sm font-body leading-relaxed font-medium",
              isRelapse ? "text-destructive" : "text-primary"
            ),
            children: message
          }
        )
      ]
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function RelapseModal({
  open,
  onOpenChange,
  addictionId,
  addictionName,
  currentDays
}) {
  const [note, setNote] = reactExports.useState("");
  const logRelapse = useLogRelapse();
  const handleConfirm = async () => {
    if (!addictionId) return;
    try {
      await logRelapse.mutateAsync({
        addictionId,
        note: note.trim() ? note.trim() : void 0
      });
      ue(
        "Relapse logged. A setback is not a defeat — you're still here, still trying.",
        {
          icon: "🌅",
          duration: 6e3
        }
      );
      setNote("");
      onOpenChange(false);
    } catch {
      ue.error("Could not log relapse. Please try again.");
    }
  };
  const handleClose = () => {
    setNote("");
    onOpenChange(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "relapse.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-destructive/15 flex items-center justify-center mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", "aria-hidden": "true", children: "🌅" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl", children: "Log a Relapse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "text-muted-foreground text-sm leading-relaxed", children: currentDays > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "You've had",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
          currentDays,
          " day",
          currentDays !== 1 ? "s" : ""
        ] }),
        " ",
        "of progress with ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: addictionName }),
        ". That progress is real and it counts — even through this moment."
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Logging a relapse for ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: addictionName }),
        ". Every moment you come back is a moment of courage."
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "relapse-note", className: "text-sm font-medium", children: [
        "Add a note",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "relapse-note",
          placeholder: "What triggered this? What can you do differently next time?",
          value: note,
          onChange: (e) => setNote(e.target.value),
          rows: 3,
          className: "text-sm resize-none",
          "data-ocid": "relapse.textarea"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Writing it down can help you learn and grow." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: handleClose,
          "data-ocid": "relapse.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "destructive",
          onClick: handleConfirm,
          disabled: logRelapse.isPending,
          "data-ocid": "relapse.confirm_button",
          children: logRelapse.isPending ? "Logging…" : "Log Relapse"
        }
      )
    ] })
  ] }) });
}
const MESSAGES_BY_DAYS = [
  {
    minDays: 0,
    messages: [
      "Every journey begins with a single step. You've taken yours.",
      "Today is day one of the rest of your life. You're doing it.",
      "The courage to begin is the greatest gift you can give yourself.",
      "You are not your past. You are the choices you make right now.",
      "Starting is the hardest part. You're already past that."
    ]
  },
  {
    minDays: 3,
    messages: [
      "Three days strong. Your body is already beginning to heal.",
      "Every hour you choose yourself is a victory. You've had many.",
      "The first week is the hardest. You're proving you can do hard things.",
      "You're building something beautiful — one day at a time."
    ]
  },
  {
    minDays: 7,
    messages: [
      "A full week of choosing yourself. That's remarkable.",
      "Seven days of strength. Your future self is grateful.",
      "You've made it through the hardest stretch. Keep going.",
      "One week down. You are stronger than you know."
    ]
  },
  {
    minDays: 14,
    messages: [
      "Two weeks of clarity. Your mind is sharper, your heart lighter.",
      "Fourteen days of commitment. This is who you're becoming.",
      "You've proven you can do this for weeks. Now do it for one more day."
    ]
  },
  {
    minDays: 30,
    messages: [
      "A full month. That's not willpower — that's character.",
      "Thirty days of showing up for yourself. Extraordinary.",
      "One month strong. The neural pathways are rewiring. You're healing.",
      "You've given yourself the gift of a month. Keep building."
    ]
  },
  {
    minDays: 60,
    messages: [
      "Two months of freedom. You're building a new life.",
      "Sixty days — your habits are shifting at the cellular level.",
      "You've changed. Not perfectly, but profoundly."
    ]
  },
  {
    minDays: 100,
    messages: [
      "100 days. One hundred mornings of choosing yourself.",
      "Triple digits. You are living proof that change is possible.",
      "A hundred days of courage. The world is better with you in it, clear-eyed."
    ]
  },
  {
    minDays: 365,
    messages: [
      "A full year. A whole revolution around the sun, sober.",
      "365 days of freedom. You have rebuilt yourself from the inside out.",
      "One year. This is who you are now — someone who keeps promises to themselves."
    ]
  }
];
const RELAPSE_MESSAGES = [
  "A relapse is not the end of your story. It's one chapter.",
  "Setbacks are part of almost every recovery. You're still here — that matters.",
  "Compassion for yourself is not weakness. It's the foundation of real change.",
  "You came back. That's what counts.",
  "The path is rarely straight. What matters is that you're still on it."
];
function pickMessage(messages, seed) {
  return messages[Math.abs(seed) % messages.length];
}
function useEncouragement(currentDays, hasRecentRelapse = false) {
  return reactExports.useMemo(() => {
    if (hasRecentRelapse) {
      const seed2 = Math.floor(Date.now() / (1e3 * 60 * 60 * 24));
      return pickMessage(RELAPSE_MESSAGES, seed2);
    }
    const tiers = [...MESSAGES_BY_DAYS].reverse();
    const tier = tiers.find((t) => currentDays >= t.minDays) ?? MESSAGES_BY_DAYS[0];
    const seed = Math.floor(Date.now() / (1e3 * 60 * 60 * 24));
    return pickMessage(tier.messages, seed);
  }, [currentDays, hasRecentRelapse]);
}
function DashboardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "dashboard.loading_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-2xl" }, i)) })
  ] });
}
function EmptyState({ onAdd }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-16 text-center space-y-5",
      "data-ocid": "dashboard.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sunrise, { className: "w-8 h-8 text-primary", "aria-hidden": "true" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Your journey starts here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: "Add the habits you're working to overcome. Each one gets its own tracker with milestones to celebrate your progress." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: onAdd,
            className: "gap-2",
            "data-ocid": "dashboard.add_first_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4", "aria-hidden": "true" }),
              "Add Your First Tracker"
            ]
          }
        )
      ]
    }
  );
}
function DashboardPage() {
  const { data: addictions, isLoading } = useAddictions();
  const [addModalOpen, setAddModalOpen] = reactExports.useState(false);
  const [relapseTarget, setRelapseTarget] = reactExports.useState(null);
  const bestDays = addictions && addictions.length > 0 ? Math.max(...addictions.map((a) => streakDaysFromStart(a.streakStart))) : 0;
  const hasRecentRelapse = (addictions == null ? void 0 : addictions.some((a) => {
    const daysSinceStart = streakDaysFromStart(a.streakStart);
    return daysSinceStart === 0 && a.totalRelapses > 0n;
  })) ?? false;
  const message = useEncouragement(bestDays, hasRecentRelapse);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "dashboard.page", children: [
    ((addictions == null ? void 0 : addictions.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EncouragementBanner,
      {
        message,
        isRelapse: hasRecentRelapse,
        "data-ocid": "dashboard.encouragement"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Trackers" }),
        addictions && addictions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body mt-0.5", children: [
          addictions.length,
          " journey",
          addictions.length !== 1 ? "s" : "",
          " in progress"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setAddModalOpen(true),
          className: "gap-2 shrink-0",
          "data-ocid": "dashboard.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4", "aria-hidden": "true" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add Tracker" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Add" })
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardSkeleton, {}) : !addictions || addictions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onAdd: () => setAddModalOpen(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: addictions.map((addiction, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddictionCard,
      {
        addiction,
        index: i + 1,
        onRelapse: (a) => setRelapseTarget(a)
      },
      addiction.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AddAddictionModal, { open: addModalOpen, onOpenChange: setAddModalOpen }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RelapseModal,
      {
        open: relapseTarget !== null,
        onOpenChange: (open) => {
          if (!open) setRelapseTarget(null);
        },
        addictionId: (relapseTarget == null ? void 0 : relapseTarget.id) ?? null,
        addictionName: (relapseTarget == null ? void 0 : relapseTarget.name) ?? "",
        currentDays: relapseTarget ? streakDaysFromStart(relapseTarget.streakStart) : 0
      }
    )
  ] });
}
export {
  DashboardPage
};
