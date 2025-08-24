import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Plus } from "lucide-react";
import type { KeyValuePair, RequestBody } from "@/types/app";

interface RequestBodyConfigProps {
  body?: RequestBody;
  onBodyChange: (body: RequestBody) => void;
}

export function RequestBodyConfig({
  body,
  onBodyChange,
}: RequestBodyConfigProps) {
  const [formData, setFormData] = useState<KeyValuePair[]>(
    body?.formData || [{ id: "1", key: "", value: "", enabled: true }]
  );

  const currentBody = body || { type: "none" as const, content: "" };

  const handleTypeChange = (type: string) => {
    onBodyChange({
      ...currentBody,
      type: type as RequestBody["type"],
      content: type === "none" ? "" : currentBody.content,
      formData:
        type === "form-data" || type === "x-www-form-urlencoded"
          ? formData
          : undefined,
    });
  };

  const handleContentChange = (content: string) => {
    onBodyChange({
      ...currentBody,
      content,
    });
  };

  const addFormDataField = () => {
    const newField = {
      id: Date.now().toString(),
      key: "",
      value: "",
      enabled: true,
    };
    const updatedFormData = [...formData, newField];
    setFormData(updatedFormData);
    onBodyChange({
      ...currentBody,
      formData: updatedFormData,
    });
  };

  const removeFormDataField = (id: string) => {
    const updatedFormData = formData.filter((field) => field.id !== id);
    setFormData(updatedFormData);
    onBodyChange({
      ...currentBody,
      formData: updatedFormData,
    });
  };

  const updateFormDataField = (
    id: string,
    field: keyof KeyValuePair,
    value: string | boolean
  ) => {
    const updatedFormData = formData.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setFormData(updatedFormData);
    onBodyChange({
      ...currentBody,
      formData: updatedFormData,
    });
  };

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(currentBody.content);
      const formatted = JSON.stringify(parsed, null, 2);
      handleContentChange(formatted);
    } catch (error) {
      // Invalid JSON, do nothing
    }
  };

  return (
    <div className="space-y-4">
      <Tabs value={currentBody.type} onValueChange={handleTypeChange}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="none">None</TabsTrigger>
          <TabsTrigger value="json">JSON</TabsTrigger>
          <TabsTrigger value="form-data">Form Data</TabsTrigger>
          <TabsTrigger value="x-www-form-urlencoded">URL Encoded</TabsTrigger>
          <TabsTrigger value="raw">Raw</TabsTrigger>
        </TabsList>

        <TabsContent value="none">
          <div className="text-sm text-muted-foreground py-8 text-center">
            This request does not have a body.
          </div>
        </TabsContent>

        <TabsContent value="json" className="space-y-4">
          <div className="flex justify-between items-center">
            <Label>JSON Content</Label>
            <Button variant="outline" size="sm" onClick={formatJSON}>
              Format JSON
            </Button>
          </div>
          <Textarea
            placeholder='{\n  "key": "value",\n  "number": 123\n}'
            value={currentBody.content}
            onChange={(e) => handleContentChange(e.target.value)}
            className="font-mono min-h-[200px]"
          />
          <div className="text-xs text-muted-foreground">
            Tip: Use the "Format JSON" button to prettify your JSON
          </div>
        </TabsContent>

        <TabsContent value="form-data" className="space-y-4">
          <div className="flex justify-between items-center">
            <Label>Form Data</Label>
            <Button variant="outline" size="sm" onClick={addFormDataField}>
              <Plus className="w-4 h-4 mr-1" />
              Add Field
            </Button>
          </div>
          <div className="space-y-2">
            {formData.map((field) => (
              <div key={field.id} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={field.enabled}
                  onChange={(e) =>
                    updateFormDataField(field.id, "enabled", e.target.checked)
                  }
                  className="w-4 h-4"
                />
                <Input
                  placeholder="Key"
                  value={field.key}
                  onChange={(e) =>
                    updateFormDataField(field.id, "key", e.target.value)
                  }
                  className="flex-1"
                />
                <Input
                  placeholder="Value"
                  value={field.value}
                  onChange={(e) =>
                    updateFormDataField(field.id, "value", e.target.value)
                  }
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFormDataField(field.id)}
                  disabled={formData.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="x-www-form-urlencoded" className="space-y-4">
          <div className="flex justify-between items-center">
            <Label>URL Encoded Form</Label>
            <Button variant="outline" size="sm" onClick={addFormDataField}>
              <Plus className="w-4 h-4 mr-1" />
              Add Field
            </Button>
          </div>
          <div className="space-y-2">
            {formData.map((field) => (
              <div key={field.id} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={field.enabled}
                  onChange={(e) =>
                    updateFormDataField(field.id, "enabled", e.target.checked)
                  }
                  className="w-4 h-4"
                />
                <Input
                  placeholder="Key"
                  value={field.key}
                  onChange={(e) =>
                    updateFormDataField(field.id, "key", e.target.value)
                  }
                  className="flex-1"
                />
                <Input
                  placeholder="Value"
                  value={field.value}
                  onChange={(e) =>
                    updateFormDataField(field.id, "value", e.target.value)
                  }
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFormDataField(field.id)}
                  disabled={formData.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="raw" className="space-y-4">
          <div className="flex justify-between items-center">
            <Label>Raw Content</Label>
          </div>
          <Textarea
            placeholder="Enter raw content here..."
            value={currentBody.content}
            onChange={(e) => handleContentChange(e.target.value)}
            className="font-mono min-h-[200px]"
          />
          <div className="text-xs text-muted-foreground">
            Raw content will be sent as-is. Make sure to set the appropriate
            Content-Type header.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
