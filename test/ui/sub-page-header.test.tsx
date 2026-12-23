import { afterEach, describe, expect, mock, spyOn, test } from "bun:test";
import { registerDom } from "../helpers/dom";

registerDom();
const { cleanup, createEvent, fireEvent, render } = await import(
	"@testing-library/react"
);
const { SubPageHeader } = await import("@/components/ui/fixed-page-header");

/** happy-dom에는 Navigation API가 없어 방문 기록을 흉내 낸다 */
function visit(...paths: string[]) {
	const entries = paths.map((path, index) => ({
		index,
		url: new URL(path, "http://localhost").href,
	}));
	Object.defineProperty(window, "navigation", {
		configurable: true,
		value: { currentEntry: entries.at(-1), entries: () => entries },
	});
	window.history.replaceState({}, "", paths[paths.length - 1]);
}

describe("하위 화면 상단 바", () => {
	afterEach(() => {
		cleanup();
		Reflect.deleteProperty(window, "navigation");
		mock.restore();
	});

	test("화면 제목은 h1이고, 뒤로 가기는 상위 화면을 가리키는 링크다", () => {
		const view = render(<SubPageHeader title="상품 상세" backHref="/market" />);

		expect(
			view.queryByRole("heading", { level: 1, name: "상품 상세" }) !== null,
		).toBe(true);
		expect(
			view.getByRole("link", { name: "뒤로 가기" }).getAttribute("href"),
		).toBe("/market");
	});

	test("앱 안에서 보던 화면이 있으면 상위 화면 대신 그 화면으로 돌아간다", () => {
		visit("/mypage/wishlist", "/market/1");
		const go = spyOn(window.history, "go").mockImplementation(() => {});
		const view = render(<SubPageHeader title="상품 상세" backHref="/market" />);
		const link = view.getByRole("link", { name: "뒤로 가기" });

		const click = createEvent.click(link);
		fireEvent(link, click);

		expect(click.defaultPrevented).toBe(true);
		expect(go).toHaveBeenCalledTimes(1);
		expect(go).toHaveBeenCalledWith(-1);
	});

	test("새 탭으로 열기(Ctrl 클릭)는 링크 그대로 둔다", () => {
		visit("/mypage/wishlist", "/market/1");
		const go = spyOn(window.history, "go").mockImplementation(() => {});
		const view = render(<SubPageHeader title="상품 상세" backHref="/market" />);

		fireEvent.click(view.getByRole("link", { name: "뒤로 가기" }), {
			ctrlKey: true,
		});

		expect(go).not.toHaveBeenCalled();
	});
});
