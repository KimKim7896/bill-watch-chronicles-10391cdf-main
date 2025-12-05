
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { addDays, format } from "date-fns";
import { adjustForSittingDay } from "@/utils/documentUtils";
import { Calendar } from "@/components/ui/calendar";

interface RescheduleDialogProps {
  onReschedule: (days: number) => void;
  children: React.ReactNode;
  currentPresentationDate?: Date;
}

export const RescheduleDialog = ({ onReschedule, children, currentPresentationDate }: RescheduleDialogProps) => {
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState<string>("7");
  const [newDeadline, setNewDeadline] = useState<Date | null>(null);

  // Calculate new deadline when days change
  useEffect(() => {
    if (currentPresentationDate && days) {
      const numDays = parseInt(days);
      if (numDays > 0 && numDays <= 365) {
        const newDate = addDays(currentPresentationDate, numDays);
        const adjustedDate = adjustForSittingDay(newDate);
        setNewDeadline(adjustedDate);
      } else {
        setNewDeadline(null);
      }
    }
  }, [days, currentPresentationDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numDays = parseInt(days);
    if (numDays > 0 && numDays <= 365) {
      onReschedule(numDays);
      setOpen(false);
      setDays("7");
      setNewDeadline(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Reschedule Document</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="days">Number of days to add</Label>
            <Input
              id="days"
              type="number"
              min="1"
              max="365"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="Enter number of days"
              className="mt-1"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Enter between 1 and 365 days
            </p>
          </div>

          {newDeadline && (
            <Card>
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium">New Deadline Date</Label>
                    <p className="text-lg font-semibold text-primary mt-1">
                      {format(newDeadline, "EEEE, MMMM do, yyyy")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {format(newDeadline, "dd/MM/yyyy")}
                    </p>
                  </div>
                  <div className="border-t pt-3">
                    <Calendar
                      mode="single"
                      selected={newDeadline}
                      disabled
                      className="rounded-md border"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => {
              setOpen(false);
              setDays("7");
              setNewDeadline(null);
            }}>
              Cancel
            </Button>
            <Button type="submit" disabled={!days || parseInt(days) <= 0 || parseInt(days) > 365}>
              Reschedule
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
