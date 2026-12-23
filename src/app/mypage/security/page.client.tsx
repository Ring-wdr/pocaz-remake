"use client";

import * as stylex from "@stylexjs/stylex";
import { AlertTriangle, Loader2, LogOut, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import { Footer } from "@/components/home";
import {
	WITHDRAW_AUTH_NOTICE,
	WITHDRAW_DELETED_NOTICE,
	WITHDRAW_KEPT_NOTICE,
} from "@/components/mypage/withdraw-notice";
import { SubPageHeader } from "@/components/ui";
import { ConfirmModal } from "@/components/ui/modal";
import { useSignOut } from "@/lib/hooks/use-sign-out";
import { api } from "@/utils/eden";

interface SecurityPageClientProps {
	loginProvider: string;
	loginEmail: string;
}

const spin = stylex.keyframes({
	"0%": { transform: "rotate(0deg)" },
	"100%": { transform: "rotate(360deg)" },
});

const styles = stylex.create({
	spinner: {
		animationName: spin,
		animationDuration: "1s",
		animationTimingFunction: "linear",
		animationIterationCount: "infinite",
	},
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
		marginBottom: spacing.md,
	},
	sectionTitle: {
		fontSize: "13px",
		fontWeight: fontWeight.semibold,
		color: colors.textMuted,
		margin: 0,
		marginBottom: spacing.xs,
		paddingLeft: spacing.xxxs,
	},
	infoCard: {
		backgroundColor: colors.bgSecondary,
		borderRadius: radius.md,
		paddingTop: spacing.sm,
		paddingBottom: spacing.sm,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
	infoRow: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		gap: spacing.sm,
		paddingTop: spacing.xxs,
		paddingBottom: spacing.xxs,
	},
	infoLabel: {
		flexShrink: 0,
		fontSize: fontSize.md,
		color: colors.textMuted,
		margin: 0,
	},
	infoValue: {
		minWidth: 0,
		overflowWrap: "anywhere",
		textAlign: "right",
		fontSize: fontSize.md,
		fontWeight: fontWeight.medium,
		color: colors.textSecondary,
		margin: 0,
	},
	list: {
		backgroundColor: colors.bgSecondary,
		borderRadius: radius.md,
		overflow: "hidden",
	},
	item: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xs,
		width: "100%",
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		backgroundColor: "transparent",
		borderWidth: 0,
		borderBottomWidth: 1,
		borderBottomStyle: "solid",
		borderBottomColor: colors.borderPrimary,
		cursor: "pointer",
		textAlign: "left",
		// 목록이 바깥을 잘라 내므로 포커스 테두리를 안쪽에 그린다
		outlineOffset: "-2px",
	},
	itemLast: {
		borderBottomWidth: 0,
	},
	icon: {
		color: colors.textMuted,
	},
	iconDanger: {
		color: colors.statusError,
	},
	label: {
		flex: 1,
		fontSize: fontSize.md,
		fontWeight: fontWeight.medium,
		color: colors.textSecondary,
	},
	labelDanger: {
		color: colors.statusError,
	},
	actionDisabled: {
		opacity: 0.6,
		cursor: "not-allowed",
	},
	warningBox: {
		display: "flex",
		gap: spacing.xs,
		paddingTop: spacing.sm,
		paddingBottom: spacing.sm,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		backgroundColor: colors.statusWarningBg,
		borderRadius: radius.md,
		marginTop: spacing.md,
	},
	warningIcon: {
		color: colors.statusWarning,
		flexShrink: 0,
	},
	warningText: {
		fontSize: fontSize.sm,
		color: colors.textSecondary,
		lineHeight: 1.5,
		margin: 0,
	},
});

type ModalType = "logout" | "delete" | null;

export default function SecurityPageClient({
	loginProvider,
	loginEmail,
}: SecurityPageClientProps) {
	const [activeModal, setActiveModal] = useState<ModalType>(null);
	const signOut = useSignOut();
	const [isLoggingOut, startLogout] = useTransition();
	const [isDeleting, startDelete] = useTransition();

	const handleLogout = () => {
		startLogout(async () => {
			try {
				toast.loading("로그아웃 중...", { id: "logout" });
				await signOut();
				toast.success("로그아웃되었습니다.", { id: "logout" });
			} catch (error) {
				console.error(error);
				toast.error("로그아웃에 실패했습니다. 다시 시도해 주세요.", {
					id: "logout",
				});
			}
		});
	};

	const handleDeleteAccount = () => {
		startDelete(async () => {
			try {
				toast.loading("회원 탈퇴 처리 중...", { id: "delete" });
				const { error } = await api.users.me.delete();
				if (error) {
					toast.error(
						error.status === 401
							? "로그인이 만료되었습니다. 다시 로그인한 뒤 시도해 주세요."
							: "회원 탈퇴에 실패했습니다. 잠시 후 다시 시도해 주세요.",
						{ id: "delete" },
					);
					return;
				}

				toast.success("회원 탈퇴가 완료되었습니다.", { id: "delete" });
				await signOut();
			} catch (error) {
				console.error(error);
				if (error instanceof Error) {
					toast.error(error.message, { id: "delete" });
				} else {
					toast.error("회원 탈퇴에 실패했습니다. 잠시 후 다시 시도해 주세요.", {
						id: "delete",
					});
				}
			}
		});
	};

	const isProcessing = isLoggingOut || isDeleting;

	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="보안" backHref="/mypage/settings" />

			<div {...stylex.props(styles.content)}>
				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>로그인 정보</h2>
					<div {...stylex.props(styles.infoCard)}>
						<div {...stylex.props(styles.infoRow)}>
							<p {...stylex.props(styles.infoLabel)}>로그인 방식</p>
							<p {...stylex.props(styles.infoValue)}>{loginProvider}</p>
						</div>
						<div {...stylex.props(styles.infoRow)}>
							<p {...stylex.props(styles.infoLabel)}>연결된 계정</p>
							<p {...stylex.props(styles.infoValue)}>{loginEmail}</p>
						</div>
					</div>
				</div>

				<div {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>계정 관리</h2>
					<div {...stylex.props(styles.list)}>
						<button
							type="button"
							onClick={() => setActiveModal("logout")}
							disabled={isProcessing}
							{...stylex.props(
								styles.item,
								isProcessing && styles.actionDisabled,
							)}
						>
							{isLoggingOut ? (
								<Loader2
									size={20}
									{...stylex.props(styles.spinner, styles.icon)}
								/>
							) : (
								<LogOut size={20} {...stylex.props(styles.icon)} />
							)}
							<span {...stylex.props(styles.label)}>
								{isLoggingOut ? "로그아웃 중..." : "로그아웃"}
							</span>
						</button>
						<button
							type="button"
							onClick={() => setActiveModal("delete")}
							disabled={isProcessing}
							{...stylex.props(
								styles.item,
								styles.itemLast,
								isProcessing && styles.actionDisabled,
							)}
						>
							{isDeleting ? (
								<Loader2
									size={20}
									{...stylex.props(styles.spinner, styles.iconDanger)}
								/>
							) : (
								<Trash2 size={20} {...stylex.props(styles.iconDanger)} />
							)}
							<span {...stylex.props(styles.label, styles.labelDanger)}>
								{isDeleting ? "처리 중..." : "회원 탈퇴"}
							</span>
						</button>
					</div>
				</div>

				<div {...stylex.props(styles.warningBox)}>
					<AlertTriangle size={20} {...stylex.props(styles.warningIcon)} />
					<p {...stylex.props(styles.warningText)}>
						회원 탈퇴 시 {WITHDRAW_DELETED_NOTICE} {WITHDRAW_KEPT_NOTICE}{" "}
						{WITHDRAW_AUTH_NOTICE}
					</p>
				</div>
			</div>

			{activeModal === "logout" && (
				<ConfirmModal
					title="로그아웃"
					description="정말로 로그아웃하시겠습니까?"
					confirmText="로그아웃"
					onConfirm={(confirmed) => {
						setActiveModal(null);
						if (confirmed) handleLogout();
					}}
					onClose={() => setActiveModal(null)}
				/>
			)}

			{activeModal === "delete" && (
				<ConfirmModal
					title="회원 탈퇴"
					description={`정말로 탈퇴하시겠습니까?\n\n${WITHDRAW_DELETED_NOTICE}\n${WITHDRAW_KEPT_NOTICE}`}
					confirmText="탈퇴하기"
					isDestructive
					onConfirm={(confirmed) => {
						setActiveModal(null);
						if (confirmed) handleDeleteAccount();
					}}
					onClose={() => setActiveModal(null)}
				/>
			)}

			<Footer />
		</div>
	);
}
