import indexFetch from "./index";

type onRegisterProps = {
  data: {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
  };
};

export async function onRegister({ data }: onRegisterProps) {
  try {
    const result = await indexFetch({
      uri: "auth/register",
      method: "POST",
      body: data,
    });
    window.localStorage.setItem("token", result.token);
    return result;
  } catch (error) {
    console.log("Registration failed in model:", error);
    alert("Registration failed. Please try again later.");
    throw error;
  }
}
