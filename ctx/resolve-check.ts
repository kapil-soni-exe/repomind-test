import { getUser } from "./users";

export async function showId(id: string) {
  const user = await getUser(id);
  return user.id;
}
