const API_BASE_URL = "https://localhost:7247/api"; // byt om din backend-port skiljer

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  // För API:t returnerar ibland text/plain vid fel
  const contentType = res.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");

  const body = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      typeof body === "string"
        ? body
        : body?.message || JSON.stringify(body);
    throw new Error(message);
  }

  return body as T;
}