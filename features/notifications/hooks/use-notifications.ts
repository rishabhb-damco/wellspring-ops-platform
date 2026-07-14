import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/constants/query-keys";
import { fetchNotifications, markNotificationRead } from "@/services/notifications.service";

export function useNotifications() {
  return useQuery({ queryKey: queryKeys.notifications.all, queryFn: fetchNotifications });
}

export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.notifications.all }),
  });
}
