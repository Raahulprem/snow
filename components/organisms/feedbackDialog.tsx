"use client";
import { Button } from "@/components/atom/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/atom/dialog";
import { useState } from "react";
import { Textarea } from "../atom/textarea";

const FeedbackDialog: React.FC = () => {
  const [feedback, setFeedback] = useState("");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="px-2" variant="ghost">Feedback</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] py-8 px-10">
        <DialogHeader>
          <DialogTitle className="mb-5 text-lg">Give us your Feedback</DialogTitle>
          <DialogDescription>
            We would love to hear your thoughts or feedback on how we can improve!
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 gap-4">
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Type your feedback here..."
              className="col-span-4"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Submit Feedback</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackDialog;
