import { zodResolver } from "@hookform/resolvers/zod";
import { FC } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { Input } from "../components/ui/input";
import { LoginSchema, LoginValues } from "../lib/validation";
import { useAppDispatch } from "../hook";
import { LoginAction } from "../redux/actions/auth";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../components/ui/use-toast";

interface LoginProps {}

const Login: FC<LoginProps> = () => {
  const { toast } = useToast();
  const navigation = useNavigate();
  const form = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {},
  });

  const dispatch = useAppDispatch();
  const onSubmit = (data: LoginValues) => {
    dispatch(LoginAction({ data: data }))
      .unwrap()
      .then(() => {
        navigation("/profile");
      })
      .catch((err) => {
        toast({
          title: "Login failed.",
          description: err,
          variant: "destructive",
        });
      });
  };
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] w-full max-w-md items-center">
      <div className="glass-card w-full p-6 sm:p-8">
        <div className="mb-8 space-y-3">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-800">
            Welcome back
          </span>
          <h1 className="page-heading">Sign in</h1>
          <p className="page-subtitle">
            Use your account credentials to access the profile and 2FA flow.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="*********" type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-3 pt-2">
              <Button type="submit" className="w-full">
                Sign in
              </Button>
              <Link to="/register" className="text-center">
                <Button variant="link" type="button" className="px-0">
                  Create account
                </Button>
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Login;
