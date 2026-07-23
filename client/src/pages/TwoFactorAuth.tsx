import { useForm } from "react-hook-form";
import { withAuth } from "../hoc/withAuth";
import { useAppDispatch, useAppSelector } from "../hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { GenOTPSchema, GenOTPValues } from "../lib/validation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { Input } from "../components/ui/input";
import { ValidateOTPAction } from "../redux/actions/auth";
import { useToast } from "../components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";

function TwoFactorAuth() {
  const { id, otp_validated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const navigation = useNavigate();
  const form = useForm<GenOTPValues>({
    resolver: zodResolver(GenOTPSchema),
    defaultValues: {
      id: id,
    },
  });

  const ValidateOTP = (values: GenOTPValues) => {
    dispatch(ValidateOTPAction({ id: values.id, token: values.token }))
      .unwrap()
      .then((res) => {
        navigation("/profile");
      })
      .catch((err) => {
        toast({
          title: "Failed Request",
          description: err,
          variant: "destructive",
        });
      });
  };

  if (otp_validated) {
    return (window.location.href = "/profile");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] w-full max-w-xl items-center px-4 py-10">
      <div className="glass-card w-full p-6 sm:p-8">
        <div className="mb-8 space-y-3">
          <span className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-800">
            Verification
          </span>
          <h1 className="page-heading">Two-factor authentication</h1>
          <p className="page-subtitle">
            Open your authenticator app and enter the 6-digit code to finish the
            secure sign-in flow.
          </p>
        </div>

        <Form {...form}>
          <form className="space-y-5" onSubmit={form.handleSubmit(ValidateOTP)}>
            <FormField
              control={form.control}
              name="token"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Verification code</FormLabel>
                  <FormControl>
                    <Input placeholder="123456" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full sm:w-auto">
              Submit code
            </Button>
          </form>
        </Form>

        <p className="mt-5 text-sm text-slate-500">
          If you do not have an authenticator app, set one up before continuing.
        </p>
      </div>
    </div>
  );
}

export default withAuth(TwoFactorAuth);
