import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CollectionsSidebar } from "@/components/collections-sidebar";
import { RequestInterface } from "@/components/request-interface";
import { ResponseDisplay } from "@/components/response-display";

export function MainLayout() {
  return (
    <div className="h-[calc(100vh-73px)]">
      {" "}
      {/* Subtract header height */}
      <ResizablePanelGroup direction="horizontal" className="min-h-full">
        {/* Collections Panel */}
        <ResizablePanel defaultSize={25} minSize={15} maxSize={40}>
          <Card className="h-full rounded-none border-r">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Collections</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[calc(100vh-130px)]">
                <div className="p-4">
                  <CollectionsSidebar />
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </ResizablePanel>

        <ResizableHandle />

        {/* Request Panel */}
        <ResizablePanel defaultSize={40} minSize={30}>
          <Card className="h-full rounded-none border-r">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Request</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <ScrollArea className="h-[calc(100vh-130px)]">
                <RequestInterface />
              </ScrollArea>
            </CardContent>
          </Card>
        </ResizablePanel>

        <ResizableHandle />

        {/* Response Panel */}
        <ResizablePanel defaultSize={35} minSize={25}>
          <Card className="h-full rounded-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Response</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <ScrollArea className="h-[calc(100vh-130px)]">
                <ResponseDisplay />
              </ScrollArea>
            </CardContent>
          </Card>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
