import { organizationCreateForm } from "@/types/organisationCreate";
import apiService from "./mainService";

export const fetchOrganisationsList = async () => {
  return await apiService("organization/list");
};

export const fetchOrganisationById = async (id: string) => {
  return await apiService(`organization/${id}`);
};

export const createOrganisation = async (body: organizationCreateForm) => {
  return await apiService(`organization/create`, "POST", body);
};
