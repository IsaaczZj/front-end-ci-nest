import { useQuery } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { getVersion } from "../api/version/get-version";

export function Version() {
  const { data, isLoading } = useQuery({
    queryKey: ["version"],
    queryFn: getVersion,
  });
  const formattedDate = data?.timestamp
    ? new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "long",
        timeStyle: "short",
      }).format(new Date(data.timestamp))
    : null;
  console.log("date raw:", data?.timestamp);
  console.log("date parsed:", new Date(data?.timestamp ?? ""));
  return (
    <main className="flex flex-col items-center justify-center gap-4">
      <div className="p-5 rounded-full bg-green-100">
        <CircleCheck className="size-10 text-white" />
      </div>
      {isLoading ? (
        <div className="animate-pulse text-gray-300">Carregando...</div>
      ) : (
        <div className="space-y-2">
          <h1 className="text-center text-4xl font-semibold">
            {data?.version}
          </h1>
          <span className="text-zinc-400 text-xl italic">{formattedDate}</span>
        </div>
      )}
    </main>
  );
}
