"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { useState } from "react";
import useRegister from "@/hooks/auth/useRegister";

function validateRegistration(data) {
  const errors = {};
  const email = data.email.trim();
  const username = data.username.trim();

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!username) errors.username = "Enter a username.";
  else if (username.length < 3 || username.length > 30) {
    errors.username = "Username must be between 3 and 30 characters.";
  }

  if (!data.password) errors.password = "Enter a password.";
  else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (!data.cPassword) errors.cPassword = "Confirm your password.";
  else if (data.password !== data.cPassword) {
    errors.cPassword = "Passwords do not match.";
  }

  return errors;
}

export default function RegisterForm() {
  const { register, loading } = useRegister();
  const router = useRouter();
  const [data, setData] = useState({
    email: "",
    username: "",
    password: "",
    cPassword: "",
  });
  const [touched, setTouched] = useState({});
  const errors = validateRegistration(data);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData((previous) => ({ ...previous, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const regSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (Object.keys(errors).length > 0) {
      setTouched({ email: true, username: true, password: true, cPassword: true });
      event.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }

    const result = await register({
      email: data.email.trim(),
      username: data.username.trim(),
      password: data.password,
    });

    if (result.error) {
      toast.error(result.error, {
        position: "top-center",
      });

      return;
    }

    toast.success("Account created.", {
      position: "top-center",
    });
    setData({
      email: "",
      username: "",
      password: "",
      cPassword: "",
    });
    setTouched({});

    router.push("/login");
  };
  return (
    <div
      className={
        "relative z-10 m-auto flex w-full max-w-5xl flex-col gap-4"
      }
    >
      <Card className="overflow-hidden rounded-2xl border border-white/10 p-0 shadow-2xl">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={regSubmit} noValidate className="min-w-0 p-5 sm:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-sm text-balance text-muted-foreground">
                  Enter your email below to create your account
                </p>
              </div>

              <Field data-invalid={!!(touched.email && errors.email)}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-invalid={!!(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                  value={data.email}
                  placeholder="m@example.com"
                  required
                />
                <FieldDescription>
                  We'll use this to contact you. We will not share your email
                  with anyone else.
                </FieldDescription>
                {touched.email && <FieldError id="email-error">{errors.email}</FieldError>}
              </Field>
              <Field data-invalid={!!(touched.username && errors.username)}>
                <FieldLabel htmlFor="name">Username</FieldLabel>
                <Input
                  onChange={handleChange}
                  onBlur={handleBlur}
                  id="name"
                  type="text"
                  name="username"
                  aria-invalid={!!(touched.username && errors.username)}
                  aria-describedby={touched.username && errors.username ? "username-error" : undefined}
                  value={data.username}
                  placeholder="Medivh"
                  required
                />
                {touched.username && <FieldError id="username-error">{errors.username}</FieldError>}
              </Field>
              <Field>
                <Field className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field data-invalid={!!(touched.password && errors.password)}>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      onChange={handleChange}
                      onBlur={handleBlur}
                      id="password"
                      type="password"
                      value={data.password}
                      required
                      name="password"
                      autoComplete="new-password"
                      aria-invalid={!!(touched.password && errors.password)}
                      aria-describedby={touched.password && errors.password ? "password-error" : undefined}
                    />
                    {touched.password && <FieldError id="password-error">{errors.password}</FieldError>}
                  </Field>

                  <Field data-invalid={!!(touched.cPassword && errors.cPassword)}>
                    <FieldLabel htmlFor="confirm-password">
                      Confirm Password
                    </FieldLabel>
                    <Input
                      onChange={handleChange}
                      onBlur={handleBlur}
                      id="confirm-password"
                      value={data.cPassword}
                      type="password"
                      required
                      name="cPassword"
                      autoComplete="new-password"
                      aria-invalid={!!(touched.cPassword && errors.cPassword)}
                      aria-describedby={touched.cPassword && errors.cPassword ? "confirm-password-error" : undefined}
                    />
                    {touched.cPassword && <FieldError id="confirm-password-error">{errors.cPassword}</FieldError>}
                  </Field>
                </Field>

                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>

              <Field>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Create Account"}
                </Button>
              </Field>

              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>

              <Field className="grid grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() =>
                    toast.info("This feature is not yet available.", {
                      position: "top-center",
                    })
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Sign up with Apple</span>
                </Button>

                <Button
                  variant="outline"
                  type="button"
                  onClick={() =>
                    toast.info("This feature is not yet available.", {
                      position: "top-center",
                    })
                  }
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Sign up with Google</span>
                </Button>

                <Button
                  onClick={() =>
                    toast.info("This feature is not yet available.", {
                      position: "top-center",
                    })
                  }
                  variant="outline"
                  type="button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Sign up with Meta</span>
                </Button>
              </Field>

              <FieldDescription className="text-center">
                Already have an account? <Link href={"/login"}>Sign in</Link>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-muted md:block">
            <Image
              src="/images/liquid.webp"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover "
              width={5000}
              height={2500}
            />
          </div>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
