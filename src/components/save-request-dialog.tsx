import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save } from "lucide-react";
import { useApp } from "@/contexts/app-provider";
import { toast } from "sonner";
import type { Request } from "@/types/app";

interface SaveRequestDialogProps {
  request: Omit<Request, "id" | "name">;
  children?: React.ReactNode;
}

export function SaveRequestDialog({
  request,
  children,
}: SaveRequestDialogProps) {
  const { collections, createCollection, createRequest } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [requestName, setRequestName] = useState("");
  const [selectedCollectionId, setSelectedCollectionId] = useState("");
  const [newCollectionName, setNewCollectionName] = useState("");
  const [isCreatingNewCollection, setIsCreatingNewCollection] = useState(false);

  const handleSave = () => {
    if (!requestName.trim()) {
      toast.error("Please enter a request name");
      return;
    }

    let collectionId = selectedCollectionId;

    // Create new collection if needed
    if (isCreatingNewCollection && newCollectionName.trim()) {
      const newCollection = createCollection(newCollectionName.trim());
      collectionId = newCollection.id;
    }

    if (!collectionId && collections.length === 0) {
      // Create a default collection if none exist
      const defaultCollection = createCollection("My Requests");
      collectionId = defaultCollection.id;
    }

    if (!collectionId && collections.length > 0) {
      collectionId = collections[0].id;
    }

    // Create the request
    const requestToSave: Omit<Request, "id"> = {
      name: requestName.trim(),
      ...request,
    };

    createRequest(collectionId, requestToSave);
    toast.success(`Request "${requestName.trim()}" saved successfully`);

    // Reset form
    setRequestName("");
    setSelectedCollectionId("");
    setNewCollectionName("");
    setIsCreatingNewCollection(false);
    setIsOpen(false);
  };

  const defaultTrigger = (
    <Button variant="outline" size="sm">
      <Save className="w-4 h-4 mr-1" />
      Save
    </Button>
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children || defaultTrigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Save Request</DialogTitle>
          <DialogDescription>
            Save this request to a collection for future use.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="request-name">Request Name</Label>
            <Input
              id="request-name"
              placeholder="Enter request name"
              value={requestName}
              onChange={(e) => setRequestName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Collection</Label>
            <div className="flex gap-2">
              <Button
                variant={isCreatingNewCollection ? "outline" : "default"}
                size="sm"
                onClick={() => setIsCreatingNewCollection(false)}
                disabled={collections.length === 0}
              >
                Existing
              </Button>
              <Button
                variant={isCreatingNewCollection ? "default" : "outline"}
                size="sm"
                onClick={() => setIsCreatingNewCollection(true)}
              >
                New Collection
              </Button>
            </div>
          </div>

          {isCreatingNewCollection ? (
            <div className="space-y-2">
              <Label htmlFor="collection-name">New Collection Name</Label>
              <Input
                id="collection-name"
                placeholder="Enter collection name"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
              />
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="collection-select">Select Collection</Label>
              {collections.length > 0 ? (
                <Select
                  value={selectedCollectionId}
                  onValueChange={setSelectedCollectionId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a collection" />
                  </SelectTrigger>
                  <SelectContent>
                    {collections.map((collection) => (
                      <SelectItem key={collection.id} value={collection.id}>
                        {collection.name} ({collection.requests.length}{" "}
                        requests)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm text-muted-foreground p-2 border rounded">
                  No collections available. Create a new one instead.
                </div>
              )}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={
              !requestName.trim() ||
              (!isCreatingNewCollection &&
                !selectedCollectionId &&
                collections.length > 0) ||
              (isCreatingNewCollection && !newCollectionName.trim())
            }
          >
            Save Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
