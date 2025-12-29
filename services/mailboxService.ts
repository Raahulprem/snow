import apiService from "./mainService";

export const fetchMailboxesByOrgId = async (orgId: string) => {
  return await apiService(`mailboxes/org/${orgId}`);
};
export const fetchMailboxesById = async (orgId: string) => {
  return await apiService(`mailboxes/${orgId}`);
};

export const updateMailbox = async (
  id: string,
  authData: {
    oAuthToken: string;
    otherMetadata: JSON;
  }
) => {
  return await apiService(`mailboxes/update/${id}`, "POST", authData);
};
