import { Button } from "../ui/button";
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
import { CardTitle } from "../ui/card";
import { X } from "lucide-react";
import Loader from "../Loader/Loader";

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
  elements: Element[];
  closeAction: () => void;
  isLoading?: boolean;
  error?: Error | null;
}

const ViewModel = ({
  title,
  elements,
  closeAction,
  isLoading,
  error,
}: ViewModelProps) => {
  if (error) <h1>Error Occurred</h1>;
  return (
    <div
      className="bg-[#0000009a] w-full h-screen absolute top-0 left-0 z-10 flex justify-center items-center"
      id="view-model"
      onClick={(e: any) => {
        if (e.target.id === "view-model") {
          closeAction();
        }
      }}
    >
      <div className="grid gap-4 p-6 rounded-xl bg-white w-full max-w-xl">
        <div className="flex justify-between items-center">
          <CardTitle>{title}</CardTitle>
          <X size={30} className="cursor-pointer" onClick={closeAction} />
        </div>
        <hr />
        {isLoading ? (
          <Loader className="h-80" />
        ) : error ? (
          <h1>Error Occurred</h1>
        ) : (
          elements.map((element, index) => {
            if (element.type === "select") {
              return (
                <div
                  key={index}
                  className="grid grid-cols-4 items-center gap-4"
                >
                  <Label htmlFor="message" className="text-right">
                    {element.label}
                  </Label>
                  <Select
                    disabled={element.disabled}
                    onValueChange={(value) => {
                      element.selectOnChange && element.selectOnChange(value);
                    }}
                    defaultValue={element.value as string}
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
                <div
                  key={index}
                  className="grid grid-cols-4 items-center gap-4"
                >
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
                <div
                  key={index}
                  className="grid grid-cols-4 items-center gap-4"
                >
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
          })
        )}
        <div className="flex justify-end">
          <Button onClick={closeAction} type="button">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ViewModel;
