# svelte-sonner API reference

Copied from the type definitions of svelte-sonner 1.2.3 (MIT). Check the installed version if something differs.

## `<Toaster />` props

```ts
export type ToasterProps = {
    /**
     * Identifies this toaster so toasts can target it via `toast(..., { toasterId })`.
     * A toaster without an `id` renders only the toasts without a `toasterId`.
     */
    id?: string;
    /**
     * Dark toasts in light mode and vice versa.
     *
     * @default false
     */
    invert?: boolean;
    /**
     * Toast's theme, either light, dark, or system.
     *
     * If using [mode-watcher](https://mode-watcher.sveco.dev), you can set this to the
     * `userPrefersMode.current` to automatically switch themes based on those preferences.
     *
     * @default 'light'
     */
    theme?: 'light' | 'dark' | 'system';
    /**
     * Place where the toasts will be rendered
     *
     * @default 'bottom-right'
     */
    position?: Position;
    /**
     * Keyboard shortcut that will move focus to the toaster area.
     *
     * @default '⌥/alt + T'
     */
    hotkey?: string[];
    /**
     * Makes error and success state more colorful
     *
     * @default false
     */
    richColors?: boolean;
    /**
     * Toasts will be expanded by default
     *
     * @default false
     */
    expand?: boolean;
    /**
     * The duration of the toast in milliseconds.
     *
     * @default 4000
     */
    duration?: number;
    /**
     * Gap between toasts when expanded, in pixels.
     *
     * @default '14px'
     */
    gap?: number;
    /**
     * Amount of visible toasts
     *
     * @default 3
     */
    visibleToasts?: number;
    /**
     * Adds a close button to all toasts, shows on hover
     *
     * @default false
     */
    closeButton?: boolean;
    /**
     * These will act as default options for all toasts.
     *
     * @default {}
     */
    toastOptions?: ToastOptions;
    /**
     * Offset from the edges of the screen.
     *
     * @default '32px'
     */
    offset?: Offset;
    /**
     * Offset from the edges of the screen for mobile devices.
     *
     * @default '16px'
     */
    mobileOffset?: Offset;
    /**
     * Pause the toast timer when the page is hidden, e.g. when the user switches
     * tabs. Toasts will not expire while the page is hidden.
     *
     * @default false
     */
    pauseWhenPageIsHidden?: boolean;
    /**
     * Directionality of toast's text
     *
     * @default 'auto'
     */
    dir?: 'ltr' | 'rtl' | 'auto';
    /**
     * The directions in which the toast can be swiped.
     *
     * @default ['top', 'right', 'bottom', 'left']
     */
    swipeDirections?: SwipeDirection[];
    /**
     * The aria-label to use for the container element, which will
     * be combined with the hotkey, if provided like so:
     *
     * ```svelte
     * <section aria-label="{containerAriaLabel} {hotkeyLabel}"
     * </section>
     * ```
     *
     * @default 'Notifications'
     */
    containerAriaLabel?: string;
    /**
     * The aria label for the close button.
     *
     * @default 'Close toast'
     */
    closeButtonAriaLabel?: string;
} & HTMLOlAttributes & ToastIcons;
```

## `toast()` options

`toast(message, options)` returns the toast id. Also `toast.success`, `.error`, `.info`, `.warning`, `.loading`, `.message`, `.promise`, `.custom`, `.dismiss`, `.getActiveToasts`.

```ts
export type ToastT<T extends AnyComponent = AnyComponent> = {
    id: number | string;
    title?: string | AnyComponent;
    type: ToastTypes;
    icon?: AnyComponent | null;
    component?: AnyComponent;
    componentProps?: ComponentProps<T>;
    richColors?: boolean;
    invert?: boolean;
    closeButton?: boolean;
    dismissible?: boolean;
    /**
     * @deprecated Use `dismissible` instead.
     */
    dismissable?: boolean;
    important?: boolean;
    description?: string | AnyComponent;
    duration?: number;
    delete?: boolean;
    action?: ToastAction | AnyComponent;
    cancel?: ToastAction | AnyComponent;
    onDismiss?: (toast: ToastT) => void;
    onAutoClose?: (toast: ToastT) => void;
    promise?: PromiseT;
    cancelButtonStyle?: string;
    actionButtonStyle?: string;
    style?: string;
    unstyled?: boolean;
    class?: string;
    classes?: ToastClasses;
    descriptionClass?: string;
    position?: Position;
    /**
     * The id of the `<Toaster />` this toast should be rendered in. Toasts without
     * a `toasterId` render in the toaster without an `id`.
     */
    toasterId?: string;
    dismiss?: boolean;
    /**
     * @internal This is used to determine if the toast has been updated to determine when to reset timer. Hacky but works.
     */
    updated?: boolean;
};
```
