import { NextApiRequest, NextApiResponse } from 'next';

export const config = { api: { externalResolver: true } };
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  
  // Example API endpoint for management-ui
  res.status(200).json({ serviceName: "management-ui", resourceId: id, status: "UPDATED" })
    service: 'management-ui',
    id: id,
    message: 'Data fetched successfully',
    timestamp: new Date().toISOString()
  });
}
