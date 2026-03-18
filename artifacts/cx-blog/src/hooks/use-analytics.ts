import { useEffect } from "react";
import { useLocation } from "wouter";
import { v4 as uuidv4 } from "uuid";
import { useTrackPageView, useTrackClick } from "@workspace/api-client-react";
import { useAuth } from "./use-auth";
import { getAuthReq } from "@/lib/utils";

const getSessionId = () => {
  let sessionId = sessionStorage.getItem("cx_hub_session_id");
  if (!sessionId) {
    sessionId = uuidv4();
    sessionStorage.setItem("cx_hub_session_id", sessionId);
  }
  return sessionId;
};

export function useAnalytics() {
  const [location] = useLocation();
  const { user } = useAuth();
  const { mutate: trackView } = useTrackPageView({ request: getAuthReq() });
  const { mutate: trackClickEvt } = useTrackClick({ request: getAuthReq() });

  useEffect(() => {
    // Only track if not in dev mode typically, but we'll track for functionality completeness
    trackView({
      data: {
        path: location,
        sessionId: getSessionId(),
        userId: user?.id,
        referrer: document.referrer || undefined
      }
    });
  }, [location, user?.id, trackView]);

  const recordClick = (elementType: string, elementId?: string, postId?: number) => {
    trackClickEvt({
      data: {
        elementType,
        elementId,
        path: location,
        postId,
        userId: user?.id,
        sessionId: getSessionId()
      }
    });
  };

  return { recordClick };
}
