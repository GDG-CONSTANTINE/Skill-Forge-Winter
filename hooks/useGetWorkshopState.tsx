import { useWorkshopState } from "@/store/workshopStore";

function useGetWorkshopState() {
  const { workshopsCount } = useWorkshopState();

  const getWorkshopState = (workshopId: string) => {
    const workshopCount = workshopsCount.find((item) => item.workshopId === workshopId);
    return workshopCount?.count ?? 0;
  };

  return { getWorkshopState, workshopsCount };
}

export default useGetWorkshopState;
