import { differenceInDays } from "date-fns";

/**
 * Calculate current countdown days for an item based on its presentation date
 * Returns negative number if overdue, 0 if exactly on due date
 */
export const calculateCurrentCountdown = (presentationDate: Date): number => {
  const now = new Date();
  // Set both dates to start of day for accurate day comparison
  const presentationStart = new Date(presentationDate);
  presentationStart.setHours(0, 0, 0, 0);
  const nowStart = new Date(now);
  nowStart.setHours(0, 0, 0, 0);
  
  const days = differenceInDays(presentationStart, nowStart);
  return days;
};

/**
 * Determine if an item is overdue based on presentation date or extension count
 * Note: Items at exactly 0 days are NOT overdue - they are in "action_required" state
 */
export const isItemOverdue = (presentationDate: Date, extensionsCount: number): boolean => {
  const countdown = calculateCurrentCountdown(presentationDate);
  // Item is overdue if countdown is less than 0 (past due date) or has been extended
  // Items at exactly 0 are in action_required state, not overdue
  return countdown < 0 || extensionsCount > 0;
};

/**
 * Get display countdown (absolute value for showing to users)
 * Returns positive number even if overdue
 */
export const getDisplayCountdown = (presentationDate: Date): number => {
  const countdown = calculateCurrentCountdown(presentationDate);
  return Math.abs(countdown);
};

/**
 * Get appropriate status based on current state
 * Returns "action_required" when countdown hits zero (frozen state)
 */
export const determineItemStatus = (
  currentStatus: string,
  presentationDate: Date,
  extensionsCount: number
): "pending" | "concluded" | "overdue" | "action_required" => {
  if (currentStatus === "concluded") {
    return "concluded";
  }
  
  const countdown = calculateCurrentCountdown(presentationDate);
  
  // If countdown is exactly 0, it needs action (frozen state)
  if (countdown === 0) {
    return "action_required";
  }
  
  // If countdown is negative or has been extended, it's overdue
  if (countdown < 0 || extensionsCount > 0) {
    return "overdue";
  }
  
  return "pending";
};
