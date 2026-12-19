// Keep initial focus on the modal itself so no control is highlighted on open.
export function openDialog(dialog: HTMLDialogElement | null) {
    if (!dialog) return;
    dialog.autofocus = true;
    dialog.showModal();
}
