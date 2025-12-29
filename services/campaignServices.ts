// import { getAuthToken } from "@/utils/helpers";
import { CampaignDetails, LeadList } from "@/types/campaign";
import apiService from "./mainService";

export const fetchCampaignsList = async () => {
  return await apiService("campaign/list");
};

export const fetchCampaignDetails = async (campaignId: string) => {
  return await apiService(`campaign/${campaignId}`);
};

export const fetchLeadsList = async (campaignId: string) => {
  return await apiService(`lead/${campaignId}`);
};

export const createCampaign = async (campaignData: CampaignDetails) => {
  return await apiService("campaign/create", "POST", campaignData);
};

export const createLeadslist = async (leadsData: LeadList) => {
  return await apiService("campaign/create", "POST", leadsData);
};

export const startCampaign = async (campaignId: string) => {
  return await apiService(`core/run/${campaignId}`, "POST");
};

export const createEmailContexts = async (emailContextData: {
  campaignId: string;
  contexts: string[];
}) => {
  return await apiService("context/create", "POST", emailContextData);
};

export const fetchEmailContexts = async (campaignId: string) => {
  return await apiService(`context/${campaignId}`);
};
/**
 * api refrences
 */
// export const generateOtp = async (user: {
//   mobileNumber: string;
//   deviceInfo: string;
// }) => {
//   return await apiService("otp/generate", "POST", user);
// };

// export const verifyOtp = async (userVerification: {
//   mobileNumber?: string;
//   otp: string;
//   otpId: string;
// }) => {
//   return await apiService("otp/verify", "POST", userVerification);
// };

// export const setAuth = async (userVerification: {
//   userId: string;
//   mode: string;
//   token: string;
//   deviceInfo: string;
// }) => {
//   const authToken = await getAuthToken();
//   return await apiService("user/auth/set", "POST", userVerification, {
//     Authorization: `${authToken}`, // Set the Authorization header with the bearer token
//   });
// };
