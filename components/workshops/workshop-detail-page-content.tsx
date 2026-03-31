"use client";

import { useEffect, useRef } from "react";

import WorkshopDetailContent from "@/components/workshops/workshop-detail-content";
import { useWorkshopState } from "@/store/workshopStore";
import { workshopType } from "@/types/workshop";

function WorkshopDetailPageContent({ workshop }: { workshop: workshopType }) {
  const { workshopsCount, fetchWorkshopsCount } = useWorkshopState();
  const hasRequestedCounts = useRef(false);

  useEffect(() => {
    if (workshopsCount.length > 0 || hasRequestedCounts.current) {
      return;
    }

    hasRequestedCounts.current = true;
    void fetchWorkshopsCount();
  }, [fetchWorkshopsCount, workshopsCount.length]);

  return <WorkshopDetailContent workshop={workshop} variant="page" />;
}

export default WorkshopDetailPageContent;
