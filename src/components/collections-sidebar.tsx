import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Folder,
  FolderOpen,
  Edit,
  Trash2,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useApp } from "@/contexts/app-provider";

const HTTP_METHOD_COLORS: Record<string, string> = {
  GET: "bg-green-500",
  POST: "bg-blue-500",
  PUT: "bg-yellow-500",
  PATCH: "bg-orange-500",
  DELETE: "bg-red-500",
  HEAD: "bg-purple-500",
  OPTIONS: "bg-gray-500",
};

export function CollectionsSidebar() {
  const {
    collections,
    createCollection,
    deleteCollection,
    deleteRequest,
    setCurrentRequest,
  } = useApp();
  const [openCollections, setOpenCollections] = useState<Set<string>>(
    new Set()
  );
  const [newCollectionName, setNewCollectionName] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const toggleCollection = (collectionId: string) => {
    const newOpenCollections = new Set(openCollections);
    if (newOpenCollections.has(collectionId)) {
      newOpenCollections.delete(collectionId);
    } else {
      newOpenCollections.add(collectionId);
    }
    setOpenCollections(newOpenCollections);
  };

  const handleCreateCollection = () => {
    if (!newCollectionName.trim()) return;
    createCollection(newCollectionName);
    setNewCollectionName("");
    setIsCreateDialogOpen(false);
  };

  const handleRequestClick = (request: any) => {
    setCurrentRequest(request);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-medium">Collections</h3>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Collection</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Collection name"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleCreateCollection();
                  }
                }}
              />
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleCreateCollection}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Collections List */}
      <div className="space-y-2">
        {collections.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Folder className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <div className="text-sm">No collections yet</div>
            <div className="text-xs">Create one to organize your requests</div>
          </div>
        ) : (
          collections.map((collection) => {
            const isOpen = openCollections.has(collection.id);

            return (
              <Collapsible
                key={collection.id}
                open={isOpen}
                onOpenChange={() => toggleCollection(collection.id)}
              >
                <div className="space-y-1">
                  {/* Collection Header */}
                  <div className="flex items-center justify-between group hover:bg-muted/50 rounded-md p-1">
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        className="flex-1 justify-start p-1"
                      >
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 mr-1" />
                        ) : (
                          <ChevronRight className="w-4 h-4 mr-1" />
                        )}
                        {isOpen ? (
                          <FolderOpen className="w-4 h-4 mr-2" />
                        ) : (
                          <Folder className="w-4 h-4 mr-2" />
                        )}
                        <span className="text-sm font-medium">
                          {collection.name}
                        </span>
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {collection.requests.length}
                        </Badge>
                      </Button>
                    </CollapsibleTrigger>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCollection(collection.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Collection Requests */}
                  <CollapsibleContent className="pl-6 space-y-1">
                    {collection.requests.map((request) => (
                      <div
                        key={request.id}
                        className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 cursor-pointer group"
                        onClick={() => handleRequestClick(request)}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            HTTP_METHOD_COLORS[request.method] || "bg-gray-500"
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">
                            {request.name}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {request.method} {request.url}
                          </div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRequestClick(request);
                            }}
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteRequest(request.id);
                            }}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {collection.requests.length === 0 && (
                      <div className="text-xs text-muted-foreground py-2">
                        No requests in this collection
                      </div>
                    )}
                  </CollapsibleContent>
                </div>
              </Collapsible>
            );
          })
        )}
      </div>
    </div>
  );
}
