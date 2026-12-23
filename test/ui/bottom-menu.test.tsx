import { afterEach, describe, expect, mock, test } from "bun:test";
import { registerDom } from "../helpers/dom";

let pathname = "/";

registerDom();
const actualNavigation = await import("next/navigation");
mock.module("next/navigation", () => ({
	...actualNavigation,
	usePathname: () => pathname,
}));
const { cleanup, render } = await import("@testing-library/react");
const { QueryClient, QueryClientProvider } = await import(
	"@tanstack/react-query"
);
const { default: BottomMenu } = await import("@/components/home/bottom-menu");

// 채팅 탭의 안 읽음 뱃지는 여기서 보지 않으므로 요청을 보내지 않게 한다
const queryClient = new QueryClient({
	defaultOptions: { queries: { enabled: false } },
});

/** 켜진 메뉴의 이름과 aria-current 값 */
function activeMenus(path: string) {
	pathname = path;
	const view = render(
		<QueryClientProvider client={queryClient}>
			<BottomMenu />
		</QueryClientProvider>,
	);
	const active = view
		.getAllByRole("link")
		.filter((link) => link.hasAttribute("aria-current"))
		.map((link) => [link.textContent, link.getAttribute("aria-current")]);
	cleanup();
	return active;
}

describe("하단 메뉴", () => {
	afterEach(cleanup);

	test("메뉴가 가리키는 화면에서는 그 메뉴만 현재 화면으로 켜진다", () => {
		expect(activeMenus("/")).toEqual([["홈", "page"]]);
		expect(activeMenus("/market")).toEqual([["마켓", "page"]]);
	});

	test("하위 화면에서도 속한 메뉴가 켜져 있다", () => {
		expect(activeMenus("/market/market-1")).toEqual([["마켓", "true"]]);
		expect(activeMenus("/chat/room-1")).toEqual([["채팅", "true"]]);
	});

	test("어느 메뉴에도 속하지 않는 화면에서는 켜지 않는다", () => {
		expect(activeMenus("/login")).toEqual([]);
	});
});
