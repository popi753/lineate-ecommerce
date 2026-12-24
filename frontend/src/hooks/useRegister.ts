import { useCallback, useState } from "react";
import { useNavigate } from "react-router";
import { onRegister } from "@/model/auth";
import { useUser } from "@/context";
import type { RegistrationFormError } from "@/types";

export default function useRegister() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [error, setError] = useState<RegistrationFormError>({
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = useCallback(
    (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError({
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
      });

      const form = e.target as HTMLFormElement;

      const formData = new FormData(form);

      const data = {
        username: String(formData.get("username")),
        email: String(formData.get("email")),
        password: String(formData.get("password")),
        password_confirmation: String(formData.get("password_confirmation")),
      };

      if (
        form.username.value === "" ||
        form.username.value.length < 3 ||
        form.username.value.length > 20
      ) {
        form.username.setCustomValidity(
          form.username.value.length < 3 || form.username.value.length > 20
            ? "The username must contain at least 3 characters and no more than 20."
            : "",
        );
      }

      if (form.email.value === "" || form.email.value.length < 6) {
        form.email.setCustomValidity(
          form.email.value.length < 6
            ? "The email must contain at least 6 characters."
            : "",
        );
      }

      if (
        form.password.value === "" ||
        form.password.value.length < 3 ||
        form.password.value.length > 20
      ) {
        form.password.setCustomValidity(
          form.password.value.length < 8 || form.password.value.length > 20
            ? "The password must contain at least 8 characters and no more than 20."
            : "",
        );
      }

      if (
        form.password_confirmation.value === "" ||
        form.password_confirmation.value.length < 8 ||
        form.password_confirmation.value.length > 20
      ) {
        form.password_confirmation.setCustomValidity(
          form.password_confirmation.value.length < 8 ||
            form.password_confirmation.value.length > 20
            ? "The password confirmation must contain at least 8 characters."
            : "",
        );
      }

      if (formData.get("password") !== formData.get("password_confirmation")) {
        form.password_confirmation.setCustomValidity(
          form.password_confirmation.value !== form.password.value
            ? "The password confirmation must match the password."
            : "",
        );
      }

      if (!form.reportValidity()) {
        return;
      }

      onRegister({ data })
        .then((result) => {
          login({ username: result.username, email: result.email }, result.token);
          navigate("/");
        })
        .catch((error) => {
          if (error.message === "Validation failed") {
            setError((prev) => ({ ...prev, ...error.errors }));
          }
        });
    },
    [login, navigate],
  );

  return { error, handleSubmit };
}
