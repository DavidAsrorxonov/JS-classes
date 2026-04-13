class ApiClient {
  constructor({ baseUrl, getToken }) {
    this.baseUrl = baseUrl;
    this.getToken = getToken;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;

    const token = this.getToken ? await this.getToken() : null;

    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const contentType = response.headers.get("content-type");

      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new ApiError({
          status: response.status,
          message: data?.message || "Request failed",
          data,
        });
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError({
        status: 0,
        message: "Network request failed",
        data: null,
      });
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, {
      method: "GET",
      ...options,
    });
  }

  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
      ...options,
    });
  }

  put(endpoint, body, options = {}) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
      ...options,
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, {
      method: "DELETE",
      ...options,
    });
  }
}

class ApiError extends Error {
  constructor({ status, message, data }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const api = new ApiClient({
  baseUrl: "https://jsonplaceholder.typicode.com",
  getToken: () => null,
});

async function testGet() {
  try {
    console.log("STARTING THE FETCH REQUEST FOR ALL POSTS");
    const posts = await api.get("/posts");
    console.log("Posts:", posts.slice(0, 3));
  } catch (error) {
    console.error("Error:", error);
  }
}

async function testGetOne() {
  try {
    console.log("STARTING THE FETCH REQUEST FOR A SINGLE POST");
    const post = await api.get("/posts/1");
    console.log("Single Post:", post);
  } catch (error) {
    console.error("Error:", error);
  }
}

testGet();
testGetOne();
