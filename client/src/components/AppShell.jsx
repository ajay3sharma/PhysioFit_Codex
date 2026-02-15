import NavBar from "./NavBar";

function AppShell({ children }) {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 md:px-6">{children}</main>
    </div>
  );
}

export default AppShell;