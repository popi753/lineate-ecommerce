const url = "http://localhost:4000/";

type indexFetchProps = {
  uri: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  headers?: { [key: string]: string };
  body?: object;
};

export default async function indexFetch({
  uri,
  method,
  headers,
  body,
}: indexFetchProps) {
  const finalUrl = url + uri;

  try {
    const response = await fetch(finalUrl, {
      method,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      const result = await response.json();
      throw result;
    }
    const result = await response.json();
    return result;
  } catch (error: unknown) {
    console.error(error);
    throw error;
  }
}
