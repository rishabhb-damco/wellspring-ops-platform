import { NOTIFICATIONS } from "@/lib/mock/notifications";
import { sleep } from "@/lib/utils";

export async function fetchNotifications() {
  await sleep(180);
  return [...NOTIFICATIONS].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function markNotificationRead(id: string) {
  await sleep(120);
  const n = NOTIFICATIONS.find((x) => x.id === id);
  if (n) n.read = true;
  return n;
}
