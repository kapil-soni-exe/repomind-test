import { getUser } from "./users";

export async function showName(id: string) {
  const user = await getUser(id);
  return user.name;
}
