import {
  fetchOrganisationById,
  fetchOrganisationsList,
} from "@/services/organisationServices";
import { organisationCardProps } from "@/types/organisationsPage";
import { create } from "zustand";

// Define the store's state and actions
interface OrganisationStore {
  organisationList: organisationCardProps[];
  organisationById: organisationCardProps;
  loadAllOrg: () => Promise<void>;
  loadOrgById: (id: string) => Promise<void>;
  isLoading: boolean;
}

// store
export const useOrganisationStore = create<OrganisationStore>((set) => ({
  organisationList: [],
  organisationById: {
    id: "",
    name: "",
    description: "",
    status: "false",
    logo: "",
    mailBoxType: "",
    mailboxStatus: "",
    userId: "",
    createdAt: "",
    updatedAt: "",
  },
  isLoading: true,
  // Loading all organisation details
  loadAllOrg: async () => {
    try {
      const response = await fetchOrganisationsList();

      if (response.status === 200) {        
        const organisationList: organisationCardProps[] = response.data;
        set({ organisationList });
      }
    } catch (error) {
      console.error("Error fetching Organisations:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  loadOrgById: async (id: string) => {
    try {
      const response = await fetchOrganisationById(id);

      if (response.status === 200) {
        const organisation: organisationCardProps = response.data;
        const organisationById = organisation;
        set({ organisationById });
      }
    } catch (error) {
      console.error("Error fetching Organisation id: ", id, error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
