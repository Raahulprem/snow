const API_BASE_URL = "http://localhost:4040/api";

const apiService = async (
  endpoint: string,
  method: string = "GET",
  body?: unknown,
  customHeaders?: Record<string, string>
) => {
  const headers = {
    "Content-Type": "application/json",
    ...customHeaders,
  };

  const options: RequestInit = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }
  console.log(options);
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, options);
    const data = await response.json();

    if (response.ok) {
      return { data, status: response.status };
    } else {
      return { error: `error fetching ${endpoint}`, status: response.status };
    }
  } catch (error) {
    console.error(`API Error: ${error}`);
    throw error;
  }
};

export default apiService;
