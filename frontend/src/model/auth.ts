import indexFetch from "./index";

type onRegisterProps = {
  data: {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
  };
};

type authResponse = {
  token: string;
  username: string;
  email: string;
};

export async function onRegister({
  data,
}: onRegisterProps): Promise<authResponse> {
  try {
    const result = await indexFetch({
      uri: "auth/register",
      method: "POST",
      body: data,
    });
    return result;
  } catch (error) {
    console.log("Registration failed in model:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      error.message !== "validation failed"
    ) {
      alert("Login failed. Please try again later.");
    }

    throw error;
  }
}

type onLoginProps = {
  data: { email: string; password: string };
};

export async function onLogin({ data }: onLoginProps): Promise<authResponse> {
  try {
    const result = await indexFetch({
      uri: "auth/login",
      method: "POST",
      body: data,
    });
    return result;
  } catch (error: unknown) {
    console.log("Login failed in model:", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      error.message !== "validation failed"
    ) {
      alert("Login failed. Please try again later.");
    }

    throw error;
  }
}

export async function onCheckProfile(token: string): Promise<Omit<authResponse, "token">> {
  try {
    const result = await indexFetch({
      uri: "auth/profile",
      method: "GET",
      headers: {
        "authorization": `Bearer ${token}`,
      }
    });
    return result;
  } catch (error: unknown) {
    console.log("Profile fetch failed in model:", error);
    throw error;
  }
}
