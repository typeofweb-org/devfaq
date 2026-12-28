import { LoginForm } from "../../../components/LoginForm/LoginForm";
import { createMetadata } from "../../../lib/metadata";

export const metadata = createMetadata({ title: "Logowanie" });

export default function LoginPage() {
	return <LoginForm />;
}
