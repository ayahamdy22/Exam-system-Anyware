import axios from "axios";

const baseUrl = "http://localhost:3000/api";

export const api = axios.create({
  baseURL: baseUrl,
});

// Announcements
export const createAnnounce = async (data: any) => {
  const response = await api.post("/announcement", data);
  return response.data.data;
};

export const getAllAnnouncements = async () => {
  const response = await api.get("/announcement");
  return response.data.data;
};

export const getAnnounce = async (id: string) => {
  const response = await api.get(`/announcement/${id}`);
  return response.data.data;
};

export const updateAnnounce = async (id: string, data: any) => {
  const response = await api.patch(`/announcement/${id}`, data);
  return response.data.data;
};

export const deleteAnnounce = async (id: string) => {
  const response = await api.delete(`/announcement/${id}`);
  return "delete successfully";
};

// Quizzes
export const createQuiz = async (data: any) => {
  const response = await api.post("/quiz", data);
  return response.data.data;
};

export const getAllQuizzes = async () => {
  const response = await api.get("/quiz");
  return response.data.data;
};

export const getQuiz = async (id: string) => {
  const response = await api.get(`/quiz/${id}`);
  return response.data.data;
};

export const updateQuiz = async (id: string, data: any) => {
  const response = await api.patch(`/quiz/${id}`, data);
  return response.data.data;
};

export const deleteQuiz = async (id: string) => {
  const response = await api.delete(`/quiz/${id}`);
  return "Delete successfully";
};
