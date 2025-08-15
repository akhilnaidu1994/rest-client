import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Download } from "lucide-react";
import { useApp } from "@/contexts/app-provider";

export function ResponseDisplay() {
  const { currentResponse } = useApp();

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return "bg-green-500";
    if (status >= 300 && status < 400) return "bg-yellow-500";
    if (status >= 400 && status < 500) return "bg-orange-500";
    if (status >= 500) return "bg-red-500";
    return "bg-gray-500";
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (!currentResponse) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <div className="text-center">
          <div className="text-lg font-medium mb-2">No Response</div>
          <div className="text-sm">Send a request to see the response here</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Response Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="flex items-center gap-1">
            <div
              className={`w-2 h-2 rounded-full ${getStatusColor(
                currentResponse.status
              )}`}
            />
            {currentResponse.status} {currentResponse.statusText}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {currentResponse.time}ms
          </span>
          <span className="text-sm text-muted-foreground">
            {currentResponse.size}
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              copyToClipboard(JSON.stringify(currentResponse.data, null, 2))
            }
          >
            <Copy className="w-4 h-4 mr-1" />
            Copy
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Save
          </Button>
        </div>
      </div>

      {/* Response Content */}
      <Tabs defaultValue="body" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="body">Body</TabsTrigger>
          <TabsTrigger value="headers">Headers</TabsTrigger>
          <TabsTrigger value="cookies">Cookies</TabsTrigger>
        </TabsList>

        <TabsContent value="body" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Response Body</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Pretty
              </Button>
              <Button variant="ghost" size="sm">
                Raw
              </Button>
            </div>
          </div>
          <div className="bg-muted rounded-md p-4">
            <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
              {typeof currentResponse.data === "object"
                ? JSON.stringify(currentResponse.data, null, 2)
                : currentResponse.data}
            </pre>
          </div>
        </TabsContent>

        <TabsContent value="headers" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Response Headers</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const headersText = Object.entries(currentResponse.headers)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join("\n");
                copyToClipboard(headersText);
              }}
            >
              <Copy className="w-4 h-4 mr-1" />
              Copy All
            </Button>
          </div>
          <div className="space-y-2">
            {Object.entries(currentResponse.headers).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between items-center py-2 border-b"
              >
                <span className="font-medium text-sm">{key}</span>
                <span className="text-sm text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cookies">
          <div className="text-sm text-muted-foreground">
            No cookies received with this response.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
