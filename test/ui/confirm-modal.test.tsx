import { afterEach, describe, expect, test } from "bun:test";
import { registerDom } from "../helpers/dom";

registerDom();
const { cleanup, fireEvent, render } = await import("@testing-library/react");
const { OverlayProvider } = await import("overlay-kit");
const { confirmAction } = await import("@/components/ui/modal/open-confirm");

describe("confirmAction", () => {
	afterEach(cleanup);

	test("확인을 누르면 true", async () => {
		const view = render(<OverlayProvider>{null}</OverlayProvider>);

		const result = confirmAction({ title: "게시글을 삭제할까요?" });
		fireEvent.click(await view.findByRole("button", { name: "확인" }));

		expect(await result).toBe(true);
	});

	test("취소를 누르면 false", async () => {
		const view = render(<OverlayProvider>{null}</OverlayProvider>);

		const result = confirmAction({ title: "게시글을 삭제할까요?" });
		fireEvent.click(await view.findByRole("button", { name: "취소" }));

		expect(await result).toBe(false);
	});

	test("Esc를 누르면 취소와 같이 false", async () => {
		const view = render(<OverlayProvider>{null}</OverlayProvider>);

		const result = confirmAction({ title: "게시글을 삭제할까요?" });
		await view.findByRole("button", { name: "취소" });
		fireEvent.keyDown(document.activeElement ?? document.body, {
			key: "Escape",
		});

		expect(await result).toBe(false);
	});

	test("Tab은 확인 창 안에서만 돈다", async () => {
		const view = render(<OverlayProvider>{null}</OverlayProvider>);

		const result = confirmAction({ title: "게시글을 삭제할까요?" });
		const dialog = await view.findByRole("dialog");
		const buttons = [...dialog.querySelectorAll("button")];
		const first = buttons[0];
		const last = buttons[buttons.length - 1];

		last.focus();
		fireEvent.keyDown(last, { key: "Tab" });
		expect(document.activeElement === first).toBe(true);

		fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
		expect(document.activeElement === last).toBe(true);

		fireEvent.click(view.getByRole("button", { name: "취소" }));
		await result;
	});
});
