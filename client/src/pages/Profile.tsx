import { FC, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import { Button } from "../components/ui/button";
import { withAuth } from "../hoc/withAuth";
import { DisableOTPAction, GenOTPAction } from "../redux/actions/auth";
import TwoFactorDialog from "../components/TwoFactorDialog";
import { useToast } from "../components/ui/use-toast";

interface ProfileProps {}

const Profile: FC<ProfileProps> = () => {
  const { fullname, otp_enabled, id } = useAppSelector((state) => state.auth);
  const { toast } = useToast();
  const [open, setOpen] = useState<boolean>(false);
  const [urlOTP, setUrlOTP] = useState<string>("");
  const dispatch = useAppDispatch();
  const Enable2FA = (id: string) => {
    dispatch(GenOTPAction({ id }))
      .unwrap()
      .then((res) => {
        setUrlOTP(res.otp_url);
        setOpen(true);
      })
      .catch((err) =>
        toast({
          title: "Generate OTP failed",
          variant: "destructive",
        }),
      );
  };

  const DisableRFA = (id: string) => {
    dispatch(DisableOTPAction({ id }))
      .unwrap()
      .then(() =>
        toast({
          title: "OTP disabled",
          variant: "default",
        }),
      )
      .catch((err) =>
        toast({
          title: "OTP failed",
          variant: "destructive",
        }),
      );
  };
  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-3xl items-center justify-center">
      <div className="glass-card w-full p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-800">
              Account status
            </span>
            <h1 className="page-heading">Welcome {fullname}</h1>
            <p className="page-subtitle max-w-xl">
              Manage your two-factor authentication from a clean dashboard with
              clearer actions and better contrast.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-600">
            <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              2FA state
            </span>
            <span className="mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white bg-slate-900">
              {otp_enabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {otp_enabled ? (
            <Button onClick={() => DisableRFA(id)} variant="outline" size="lg">
              Disable 2FA
            </Button>
          ) : (
            <Button onClick={() => Enable2FA(id)} size="lg">
              Enable 2FA
            </Button>
          )}
        </div>

        <TwoFactorDialog open={open} setOpen={setOpen} urlOTP={urlOTP} />
      </div>
    </div>
  );
};

export default withAuth(Profile);
