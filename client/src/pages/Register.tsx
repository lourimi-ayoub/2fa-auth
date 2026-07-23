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
import { useAppDispatch } from "../hook";
import { RegisterSchema, RegisterValues } from "../lib/validation";
import { RegisterAction } from "../redux/actions/auth";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/ui/use-toast";

interface RegisterProps {}

const Register: FC<RegisterProps> = () => {
  const navigation = useNavigate();
  const { toast } = useToast();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {},
  });
  const dispatch = useAppDispatch();
  const onSubmit = (data: RegisterValues) => {
    dispatch(RegisterAction({ data: data }))
      .unwrap()
      .then(() => {
        navigation("/login");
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
          <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-800">
            Start here
          </span>
          <h1 className="page-heading">Create account</h1>
          <p className="page-subtitle">
            Register once, then move directly into the secure profile and 2FA
            setup flow.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="fullname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                    <Input placeholder="saby" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email@domain.com" {...field} />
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
                    <Input
                      placeholder="**********"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Sign up
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Register;
