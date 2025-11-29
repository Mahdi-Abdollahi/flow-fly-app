const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      //   "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
      ...options.headers,
    },
    cache: "no-store",
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function get<T>(
  endpoint: string,
  options: RequestInit
): Promise<T> {
  return apiClient<T>(endpoint, { method: "GET", ...options });
}

export async function post<T>(
  endpoint: string,
  body: BodyInit,
  options: RequestInit
): Promise<T> {
  return apiClient<T>(endpoint, { method: "POST", body, ...options });
}

export async function patch<T>(
  endpoint: string,
  body: BodyInit,
  options: RequestInit
): Promise<T> {
  return apiClient<T>(endpoint, { method: "PATCH", body, ...options });
}

export async function put<T>(
  endpoint: string,
  body: BodyInit,
  options: RequestInit
): Promise<T> {
  return apiClient<T>(endpoint, { method: "PUT", body, ...options });
}

export async function deleteApi<T>(
  endpoint: string,
  options: RequestInit
): Promise<T> {
  return apiClient<T>(endpoint, { method: "DELETE", ...options });
}
