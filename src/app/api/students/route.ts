import { getstudentDB } from '@/db/studentDB';

export async function GET(): Promise<Response> {
  const groups = await getstudentDB();

  return new Response(JSON.stringify(groups), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
