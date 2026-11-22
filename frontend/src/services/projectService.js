import http from "./httpService";

export function getOwnerProjectsApi() {
  return http.get("/project/owner-projects").then(({ data }) => {
    return data.data;
  });
}

// get request to backend for delete project in modal...
export function removeProjectApi(id) {
  return http.delete(`/project/${id}`).then(({ data }) => {
    return data.data;
  });
}
