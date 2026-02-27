// API base URL - points to our NestJS backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// helper function to make API requests
// adds the auth token and handles errors
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  // add auth token if we have one
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // parse the response
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage = data?.message || 'Something went wrong';
    throw new Error(errorMessage);
  }

  return data;
}

// ---- Auth API ----

export async function registerUser(email: string, password: string, name?: string) {
  return fetchAPI('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

export async function loginUser(email: string, password: string) {
  return fetchAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function getMe() {
  return fetchAPI('/auth/me');
}

// ---- Blog API (authenticated) ----

export async function getMyBlogs() {
  return fetchAPI('/blogs');
}

export async function getMyBlog(id: string) {
  return fetchAPI(`/blogs/${id}`);
}

export async function createBlog(data: { title: string; content: string; isPublished?: boolean }) {
  return fetchAPI('/blogs', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateBlog(id: string, data: { title?: string; content?: string; isPublished?: boolean }) {
  return fetchAPI(`/blogs/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteBlog(id: string) {
  return fetchAPI(`/blogs/${id}`, {
    method: 'DELETE',
  });
}

// ---- Public API ----

export async function getPublicFeed(page: number = 1, limit: number = 10) {
  return fetchAPI(`/public/feed?page=${page}&limit=${limit}`);
}

export async function getPublicBlog(slug: string) {
  return fetchAPI(`/public/blogs/${slug}`);
}

// ---- Like API ----

export async function likeBlog(blogId: string) {
  return fetchAPI(`/blogs/${blogId}/like`, {
    method: 'POST',
  });
}

export async function unlikeBlog(blogId: string) {
  return fetchAPI(`/blogs/${blogId}/like`, {
    method: 'DELETE',
  });
}

export async function getLikeStatus(blogId: string) {
  return fetchAPI(`/blogs/${blogId}/like/status`);
}

// ---- Comment API ----

export async function getComments(blogId: string) {
  return fetchAPI(`/blogs/${blogId}/comments`);
}

export async function createComment(blogId: string, content: string) {
  return fetchAPI(`/blogs/${blogId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
}
