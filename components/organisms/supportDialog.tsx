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
import { Input } from "@/components/atom/input";
import { Label } from "@/components/atom/label";
import { useState } from "react";
import { Textarea } from "../atom/textarea";

const SupportDialog: React.FC = () => {
  const [issue, setIssue] = useState("");
  const [email, setEmail] = useState("");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="px-2" variant="ghost">Support</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] py-8 px-10">
        <DialogHeader>
          <DialogTitle className="mb-5 text-lg">Support</DialogTitle>
          <DialogDescription>
            Please describe your issue below and provide your email so we can reach out to assist.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email">
              Email
            </Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label htmlFor="issue">
              Description
            </Label>
            <Textarea
              id="issue"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              placeholder="Describe your issue"
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SupportDialog;
