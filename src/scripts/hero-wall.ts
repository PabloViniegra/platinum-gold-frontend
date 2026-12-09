function clamp(value: number, min = 0, max = 1): number {
	return Math.min(max, Math.max(min, value));
}

export function mountHeroWall(stage: HTMLElement): () => void {
	const pin = stage.closest("[data-hero-pin]");
	const overlay = stage.querySelector("[data-hero-overlay]");
	const cta = stage.querySelector("a[href='/getting-started']");
	let aimed = false;

	function setSpot(x: number, y: number): void {
		stage.style.setProperty("--spot-x", `${x}%`);
		stage.style.setProperty("--spot-y", `${y}%`);
	}

	function setTilt(x: number, y: number): void {
		stage.style.setProperty("--tilt-x", `${x.toFixed(2)}deg`);
		stage.style.setProperty("--tilt-y", `${y.toFixed(2)}deg`);
	}

	function onPointerMove(event: PointerEvent): void {
		if (aimed || event.pointerType !== "mouse") {
			return;
		}
		const rect = stage.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) {
			return;
		}
		const x = ((event.clientX - rect.left) / rect.width) * 100;
		const y = ((event.clientY - rect.top) / rect.height) * 100;
		setSpot(x, y);
		setTilt(clamp((x - 50) / 50, -1, 1) * 1.5, clamp((50 - y) / 50, -1, 1) * 1.5);
	}

	function resetTilt(): void {
		setTilt(0, 0);
	}

	function aimAtCta(): void {
		if (!(cta instanceof HTMLElement)) {
			return;
		}
		aimed = true;
		const stageRect = stage.getBoundingClientRect();
		const ctaRect = cta.getBoundingClientRect();
		if (stageRect.width === 0 || stageRect.height === 0) {
			return;
		}
		const x =
			((ctaRect.left + ctaRect.width / 2 - stageRect.left) / stageRect.width) *
			100;
		const y =
			((ctaRect.top + ctaRect.height / 2 - stageRect.top) / stageRect.height) *
			100;
		setSpot(x, y);
	}

	function releaseAim(): void {
		aimed = false;
	}

	function onScroll(): void {
		if (!(pin instanceof HTMLElement)) {
			return;
		}
		const span = pin.offsetHeight - window.innerHeight;
		if (span <= 0) {
			stage.style.setProperty("--hero-p", "0");
			return;
		}
		const p = clamp(-pin.getBoundingClientRect().top / span);
		stage.style.setProperty("--hero-p", p.toFixed(4));
		if (overlay instanceof HTMLElement) {
			overlay.toggleAttribute("inert", p > 0.4);
		}
	}

	const controller = new AbortController();
	const { signal } = controller;
	stage.addEventListener("pointermove", onPointerMove, { signal });
	stage.addEventListener("pointerleave", resetTilt, { signal });
	window.addEventListener("scroll", onScroll, { passive: true, signal });
	if (cta instanceof HTMLElement) {
		cta.addEventListener("pointerenter", aimAtCta, { signal });
		cta.addEventListener("pointerleave", releaseAim, { signal });
		cta.addEventListener("focus", aimAtCta, { signal });
		cta.addEventListener("blur", releaseAim, { signal });
	}
	onScroll();

	return () => {
		controller.abort();
		for (const prop of ["--spot-x", "--spot-y", "--hero-p", "--tilt-x", "--tilt-y"]) {
			stage.style.removeProperty(prop);
		}
		if (overlay instanceof HTMLElement) {
			overlay.removeAttribute("inert");
		}
	};
}
