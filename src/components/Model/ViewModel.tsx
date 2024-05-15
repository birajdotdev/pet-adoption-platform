import { useState } from "react";
import { Button } from "../ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

export interface Element {
  label: string;
  placeholder?: string;
  value: string;
  type?: "text" | "select" | "textarea" | "image";
  disabled?: boolean;
  options?: {
    label: string;
    value: string;
  }[];
  selectOnChange?: (value: string) => void;
}

interface ViewModelProps {
  title: string;
  description?: string;
  elements: Element[];
}

const ViewModel = ({ title, description, elements }: ViewModelProps) => {
  return (
    <DialogContent className="max-w-xl">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        {elements.map((element, index) => {
          if (element.type === "select") {
            const [selectedValue, setSelectedValue] = useState<null | string>(
              element.value
            );
            return (
              <div key={index} className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="message" className="text-right">
                  {element.label}
                </Label>
                <Select
                  disabled={element.disabled}
                  onValueChange={(value) => {
                    setSelectedValue(value);
                    element.selectOnChange && element.selectOnChange(value);
                  }}
                  defaultValue={selectedValue as string}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={element.placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {element.options?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          }
          if (element.type === "textarea") {
            return (
              <div key={index} className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">{element.label}</Label>
                <Textarea
                  id="message"
                  value={element.value}
                  disabled={element.disabled}
                  className="col-span-3"
                />
              </div>
            );
          }
          if (element.type === "image") {
            return (
              <div key={index} className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">{element.label}</Label>
                <img src={element.value} alt="Image" className="col-span-3" />
              </div>
            );
          }
          return (
            <div key={index} className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">{element.label}</Label>
              <Input
                id="name"
                value={element.value}
                disabled={element.disabled}
                className="col-span-3"
              />
            </div>
          );
        })}
      </div>
      <DialogFooter>
        <DialogClose>
          <Button type="button">Close</Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
};

export default ViewModel;
