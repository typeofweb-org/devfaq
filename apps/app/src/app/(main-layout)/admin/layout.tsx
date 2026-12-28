import { ReactNode } from "react";
import { Container } from "../../../components/Container";
import { createMetadata } from "../../../lib/metadata";

export const metadata = createMetadata({ title: "Admin" });

export default function AdminPageLayout({ children }: { readonly children: ReactNode }) {
	return <Container as="main">{children}</Container>;
}
