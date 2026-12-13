/** Shared class sets so every form on the site (inquiry, tour, contact) looks the same. */
export const field = {
  label: "text-sm font-medium text-foreground",
  input:
    "h-12 rounded-xl border-border bg-background px-4 text-sm shadow-none transition-[border-color,box-shadow] duration-200 md:text-sm hover:border-foreground/25 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 dark:bg-input/20 dark:focus-visible:border-accent dark:focus-visible:ring-accent/15",
  textarea:
    "min-h-32 rounded-xl border-border bg-background px-4 py-3 text-sm shadow-none transition-[border-color,box-shadow] duration-200 md:text-sm hover:border-foreground/25 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 dark:bg-input/20 dark:focus-visible:border-accent dark:focus-visible:ring-accent/15",
  select:
    "h-12 w-full appearance-none rounded-xl border border-border bg-background bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23889' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-sm outline-none transition-[border-color,box-shadow] duration-200 hover:border-foreground/25 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 aria-invalid:border-destructive dark:bg-input/20 dark:focus-visible:border-accent dark:focus-visible:ring-accent/15",
  error: "text-xs text-destructive",
} as const;
