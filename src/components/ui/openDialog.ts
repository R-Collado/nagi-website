// Keep initial focus on the modal itself so no control is highlighted on open.
export function openDialog(dialog: HTMLDialogElement | null) {
    if (!dialog || dialog.open) return;
    dialog.autofocus = true;
    // Some browsers dispatch a non-cancelable native cancel event for Escape.
    dialog.onkeydown = event => {
        if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
        event.preventDefault();
        closeDialog(dialog);
    };
    dialog.oncancel = event => {
        if (!event.cancelable) return;
        event.preventDefault();
        closeDialog(dialog);
    };
    dialog.showModal();
}

export async function closeDialog(dialog: HTMLDialogElement | null) {
    if (!dialog?.open || dialog.hasAttribute('data-closing')) return;

    // Keep focus and scroll locked until the wipe finishes, even for calendars
    // that unmount as soon as the native close event fires.
    dialog.setAttribute('data-closing', '');
    const wipe = dialog.getAnimations().find(animation =>
        animation instanceof CSSTransition && animation.transitionProperty === 'clip-path'
    );
    if (wipe) await wipe.finished.catch(() => {});
    dialog.close();
    dialog.removeAttribute('data-closing');
}
