import * as stylex from "@stylexjs/stylex";
import {
	colors,
	fontSize,
	fontWeight,
	spacing,
} from "@/app/global-tokens.stylex";
import { Footer } from "@/components/home";
import { SupportHelpCard } from "@/components/support/help-card";
import { SubPageHeader } from "@/components/ui";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "개인정보 처리방침 | POCAZ",
	description: "포카즈 개인정보 처리방침과 수집·이용 내역을 확인하세요.",
	path: "/support/privacy",
	ogTitle: "Privacy Policy",
});

const styles = stylex.create({
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
	content: {
		flex: 1,
		paddingTop: spacing.md,
		paddingBottom: spacing.md,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
	section: {
		marginBottom: spacing.lg,
	},
	sectionTitle: {
		fontSize: fontSize.lg,
		fontWeight: fontWeight.bold,
		color: colors.textPrimary,
		margin: 0,
		marginBottom: spacing.xs,
	},
	sectionContent: {
		fontSize: fontSize.md,
		color: colors.textSecondary,
		lineHeight: 1.7,
		margin: 0,
	},
	list: {
		listStyleType: "disc",
		paddingLeft: "1.5em",
	},
	lastUpdated: {
		fontSize: fontSize.sm,
		color: colors.textMuted,
		margin: 0,
		marginBottom: spacing.md,
	},
	supportSection: {
		marginTop: spacing.lg,
	},
});

export default function PrivacyPage() {
	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="개인정보처리방침" backHref="/" />

			<div {...stylex.props(styles.content)}>
				<p {...stylex.props(styles.lastUpdated)}>최종 수정일: 2024년 1월 1일</p>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>1. 수집하는 개인정보</h2>
					<p {...stylex.props(styles.sectionContent)}>
						회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>필수: 이메일 주소, 닉네임</li>
						<li>선택: 프로필 이미지</li>
						<li>자동 수집: 서비스 이용 기록, 접속 로그, 기기 정보</li>
					</ul>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>
						2. 개인정보의 수집 목적
					</h2>
					<p {...stylex.props(styles.sectionContent)}>
						수집된 개인정보는 다음의 목적으로 이용됩니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>회원 가입 및 관리</li>
						<li>서비스 제공 및 개선</li>
						<li>부정 이용 방지 및 서비스 보안</li>
						<li>고객 상담 및 민원 처리</li>
					</ul>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>
						3. 개인정보의 보유 기간
					</h2>
					<p {...stylex.props(styles.sectionContent)}>
						회사는 원칙적으로 개인정보 수집 및 이용 목적이 달성된 후에는 해당
						정보를 지체 없이 파기합니다. 단, 관계 법령에 따라 보존할 필요가 있는
						경우 해당 기간 동안 보관합니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>계약 또는 청약철회 등에 관한 기록: 5년</li>
						<li>대금결제 및 재화 등의 공급에 관한 기록: 5년</li>
						<li>소비자 불만 또는 분쟁처리에 관한 기록: 3년</li>
					</ul>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>
						4. 개인정보의 제3자 제공
					</h2>
					<p {...stylex.props(styles.sectionContent)}>
						회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 단,
						다음의 경우에는 예외로 합니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>이용자가 사전에 동의한 경우</li>
						<li>
							법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와
							방법에 따라 수사기관의 요구가 있는 경우
						</li>
					</ul>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>5. 이용자의 권리</h2>
					<p {...stylex.props(styles.sectionContent)}>
						이용자는 언제든지 자신의 개인정보를 조회하거나 수정할 수 있으며,
						회원 탈퇴를 통해 개인정보의 삭제를 요청할 수 있습니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>개인정보 조회/수정: 마이페이지 &gt; 프로필 수정</li>
						<li>회원 탈퇴: 마이페이지 &gt; 설정 &gt; 보안 &gt; 회원 탈퇴</li>
					</ul>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>6. 문의처</h2>
					<p {...stylex.props(styles.sectionContent)}>
						개인정보 관련 문의는 아래 연락처로 문의해 주시기 바랍니다.
					</p>
					<ul {...stylex.props(styles.sectionContent, styles.list)}>
						<li>이메일: akswnd55@gmail.com</li>
						<li>고객센터: 1:1 문의</li>
					</ul>
				</div>

				<div {...stylex.props(styles.supportSection)}>
					<SupportHelpCard description="개인정보 열람·삭제·수정 요청은 1:1 문의 또는 이메일로 접수해 주세요." />
				</div>
			</div>

			<Footer />
		</div>
	);
}
