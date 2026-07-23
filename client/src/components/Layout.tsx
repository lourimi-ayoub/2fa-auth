import { Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hook";
import { LogOutAction } from "../redux/actions/auth";
import { Button } from "./ui/button";

function Layout() {
  const { id } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const Logout = (id: string) => {
    dispatch(LogOutAction({ id }))
      .unwrap()
      .then(() => {
        window.location.href = "/login";
        localStorage.clear();
      })
      .catch((err) => alert(err));
  };

  return (
    <div className="app-shell min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
              2FA Dashboard
            </p>
            <h1 className="mt-1 text-lg font-semibold text-slate-950">
              Secure access
            </h1>
          </div>
          {id && (
            <Button onClick={() => Logout(id)} variant="outline">
              Logout
            </Button>
          )}
        </header>

        <main className="flex-1 px-5 py-8 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
