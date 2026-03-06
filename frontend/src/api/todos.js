import api from './auth';

export const getTodos = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await api.get('/todos', config);
  return response.data;
};

export const createTodo = async (title, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await api.post('/todos', { title }, config);
  return response.data;
};

export const updateTodoApi = async (id, updates, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await api.put(`/todos/${id}`, updates, config);
  return response.data;
};

export const deleteTodoApi = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await api.delete(`/todos/${id}`, config);
  return response.data;
};
