import { FC } from "react";
import { Button } from "./ui/button";
import { QRCodeCanvas } from "qrcode.react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GenOTPSchema, GenOTPValues } from "../lib/validation";
import { useAppDispatch, useAppSelector } from "../hook";
import { VerifyOTPAction } from "../redux/actions/auth";
import { useToast } from "./ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "./ui/dialog";

interface TwoFactorDialogProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  urlOTP: string;
}

const TwoFactorDialog: FC<TwoFactorDialogProps> = ({
  open,
  setOpen,
  urlOTP,
}) => {
  const { id } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const form = useForm<GenOTPValues>({
    resolver: zodResolver(GenOTPSchema),
    defaultValues: {
      id,
    },
  });

  const VerifyOtpCode = (values: GenOTPValues) => {
    dispatch(VerifyOTPAction({ id: values.id, token: values.token }))
      .unwrap()
      .then(() => {
        setOpen(false);
        toast({
          title: "2FA enabled",
          variant: "default",
        });
      })
      .catch((err) => {
        toast({
          title: "Failed Request",
          description: err,
          variant: "destructive",
        });
      });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-5xl p-0 sm:rounded-2xl">
        <DialogHeader>
          <DialogDescription>
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                    2FA setup
                  </p>
                  <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
                    Two-factor authentication setup
                  </h1>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
                    Scan the QR code with your authenticator app, then confirm
                    the code to activate 2FA.
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
                  <div className="glass-card p-5 sm:p-6">
                    <h2 className="text-lg font-semibold text-slate-950">
                      How to set it up
                    </h2>
                    <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                      <li>1. Open your authenticator app.</li>
                      <li>2. Scan the QR code on the right.</li>
                      <li>3. Enter the 6-digit code below.</li>
                    </ol>

                    <Form {...form}>
                      <form
                        className="mt-8 space-y-5"
                        onSubmit={form.handleSubmit(VerifyOtpCode)}
                      >
                        <FormField
                          control={form.control}
                          name="token"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Verification code</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="123456"
                                  type="text"
                                  id="verificationCode"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full sm:w-auto">
                          Confirm code
                        </Button>
                      </form>
                    </Form>
                  </div>

                  <div className="glass-card flex flex-col items-center gap-4 p-5 text-center sm:p-6">
                    <div className="rounded-3xl bg-white p-4 shadow-sm">
                      <QRCodeCanvas value={urlOTP} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">
                        Scan me
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                        Use the QR code above to add the account to your app.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default TwoFactorDialog;
