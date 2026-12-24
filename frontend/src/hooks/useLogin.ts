import { useCallback, useState } from "react";
import { useNavigate } from "react-router";
import { onLogin } from "@/model/auth";
import type { RegistrationFormError } from "@/types";
import { useUser } from "@/context/UserContext";

type LoginError = Omit<
  RegistrationFormError,
  "username" | "password_confirmation"
>;

export default function useLogin() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [error, setError] = useState<LoginError>({ email: "", password: "" });

  const handleSubmit = useCallback(
    (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError({ email: "", password: "" });

      const form = e.target as HTMLFormElement;

      const formData = new FormData(form);

      const data = {
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      };

      if (form.email.value === "" || form.email.value.length < 6) {
        form.email.setCustomValidity(
          form.email.value.length < 6
            ? "The email must contain at least 6 characters."
            : "",
        );
      }
      if (form.password.value === "" || form.password.value.length < 8 || form.password.value.length > 20) {
        form.password.setCustomValidity(
          form.password.value.length < 8 || form.password.value.length > 20
            ? "The password must contain at least 8 characters and no more than 20."
            : "",
        );
      }

      if (!form.reportValidity()) {
        return;
      }

      onLogin({ data })
        .then((result) => {
          login({ username: result.username, email: result.email }, result.token);
          navigate("/");
        })
        .catch((error) => {
          if (error.message === "Validation failed") {
            setError((prev) => ({ ...prev, ...error.errors }));
          }
          console.log("Login failed in hook:", error);
        });
    },
    [login, navigate],
  );

  return {
    error,
    handleSubmit,
  };
}
