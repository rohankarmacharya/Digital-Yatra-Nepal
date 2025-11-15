import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  message: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method === 'POST') {
    const { name, email, subject, message } = req.body;

    console.log('Form Data:', { name, email, subject, message });

    res.status(200).json({ message: 'Email sent successfully' });
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
