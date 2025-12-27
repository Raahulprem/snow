import { create } from 'zustand';
// import { fetchCampaignList, fetchCampaignDetails, createCampaignAPI } from '@/services/campaign';
import { fetchCampaignDetails, fetchCampaignsList, fetchEmailContexts, fetchLeadsList } from '@/services/campaignServices';
import { Campaign, CampaignDetails, Leads } from '@/types/campaign';
import { generateDynamicColumns } from '@/config/campaignConfig';
import { ColumnDef } from '@tanstack/react-table';


// Define the store's state and actions
interface CampaignStore {
  campaignList: Campaign[];            // List of campaigns
  selectedCampaign: CampaignDetails | null;  // Selected campaign details
  isLoading: boolean;                  // Loading state
  leadsList: Leads[];
  leadsColumns: ColumnDef<Leads>[];
  selectedCampaignId: string;
  emailContexts: [];
  loadCampaigns: () => Promise<void>;  // Fetch all campaigns
  loadCampaignDetails: (id: string) => Promise<void>; // Fetch campaign details
  loadLeads: (campaignId: string) => Promise<void>;
  setSelectedCampaignId: (id: string) => void;
  loadEmailContexts: (campaignId: string) => Promise<void>;
}

// store
export const useCampaignStore = create<CampaignStore>((set) => ({
  campaignList: [],              // Initialize empty campaign list
  selectedCampaign: null,        // Initially, no selected campaign
  isLoading: false,              // Loading state is initially false
  selectedCampaignId: "",
  leadsList: [],
  leadsColumns: [],
  emailContexts: [],

  // Fetch all campaigns
  loadCampaigns: async () => {
    set({ isLoading: true });   // Set loading to true
    try{
        const response = await fetchCampaignsList();

        if(response.status === 200){            
            const campaigns: Campaign[] = response.data ?? [];
            set({ campaignList: campaigns, isLoading: false });
        }
        
    } catch (error){
        console.error("Error fetching campaigns:", error);
        set({ isLoading: false });
    }
  },

  // Fetch campaign details by ID
  loadCampaignDetails: async (id: string) => {
    set({ isLoading: true });  // Set loading to true

    try{
        const response = await fetchCampaignDetails(id); // Fetch campaign details from the API

        if(response.status === 200){
            const campaignDetails = response.data; // Find the campaign by ID
            set({ selectedCampaign: campaignDetails, isLoading: false });
        }
        
    } catch (error) {
        console.error("Error fetching campaigns details for id", error);
        set({ isLoading: false });
    }
  },

  loadLeads: async (campaignId: string) => {
    console.log(campaignId);
    
    set({ isLoading: true });

    try{
        const response = await fetchLeadsList(campaignId);

        if(response.status === 200){
            const leads: Leads[] = response.data;
            set({ leadsList: leads, isLoading: false });
            const cols = generateDynamicColumns(leads);
            set({ leadsColumns: cols });
            
        }
    } catch (error) {
        console.log("Error Fetching Leads:", error);
        set({ isLoading: false});
    }
  },

  setSelectedCampaignId: (id: string) => set({ selectedCampaignId: id }),

  loadEmailContexts: async(campaignId: string) => {
    set({ isLoading: true });

    try{
      const response = await fetchEmailContexts(campaignId);

      if(response.status === 200){
        const emailContexts = response.data.contexts;
        set({ emailContexts: emailContexts})
      }
    } catch (error) {
      console.log("Error Fetching contexts:", error);
    } finally {
      set({ isLoading: false});
    }
  }
}));
