export function bindDialogLightDismiss(
	dialog: HTMLDialogElement,
	isBusy?: () => boolean,
): () => void {
	if ("closedBy" in HTMLDialogElement.prototype) return () => {};

	function onBackdropClick(event: MouseEvent): void {
		if (isBusy?.() || event.target !== dialog) return;
		const rect = dialog.getBoundingClientRect();
		const inside = rect.top <= event.clientY
			&& event.clientY <= rect.bottom
			&& rect.left <= event.clientX
			&& event.clientX <= rect.right;
		if (!inside) dialog.close();
	}

	dialog.addEventListener("click", onBackdropClick);
	return () => dialog.removeEventListener("click", onBackdropClick);
}
