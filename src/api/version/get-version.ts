import { api } from "../../utils/api";

interface GetVersionDTOResponse {
  version: string;
  timestamp: string;
}
export async function getVersion() {
  const response = await api.get<GetVersionDTOResponse>("/version");
  return response.data;
}
