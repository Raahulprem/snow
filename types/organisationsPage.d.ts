export interface organisationCardProps {
  createdAt: string;
  description: string;
  id: string;
  logo: string;
  mailBoxType: string;
  mailboxStatus: string;
  name: string;
  status: string;
  updatedAt: string;
  userId: string;
}

export interface mailBoxColumn {
  id: number;
  esp: string;
  email: string;
  password: string;
  ipAddress: string;
  adsPowerId: string;
  createdBy: string;
  name: string;
}
