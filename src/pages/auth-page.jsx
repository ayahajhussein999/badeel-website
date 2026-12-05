import AuthLeft from "../components/auth/auth-left";
import AuthRight from "../components/auth/auth-right";
export default function AuthPage({ mode = "login" }) {
  return (
    <main className="flex min-h-screen w-full">
         <AuthRight mode={mode} />
      <AuthLeft mode={mode} />
     
    </main>
  );
}