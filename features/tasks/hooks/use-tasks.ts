import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/constants/query-keys";
import { completeTask, fetchTasks } from "@/services/tasks.service";

export function useTasks() {
  return useQuery({
    queryKey: queryKeys.tasks.all,
    queryFn: fetchTasks,
  });
}

export function useCompleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: completeTask,
    onMutate: async (id: string) => {
      await qc.cancelQueries({ queryKey: queryKeys.tasks.all });
      const prev = qc.getQueryData(queryKeys.tasks.all);
      qc.setQueryData(queryKeys.tasks.all, (old: Awaited<ReturnType<typeof fetchTasks>> | undefined) =>
        old?.map((t) => (t.id === id ? { ...t, status: "completed" as const } : t))
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(queryKeys.tasks.all, ctx.prev);
      toast.error("Couldn't complete task.");
    },
    onSuccess: () => toast.success("Task completed"),
    onSettled: () => qc.invalidateQueries({ queryKey: queryKeys.tasks.all }),
  });
}
