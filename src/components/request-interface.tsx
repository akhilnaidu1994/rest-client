import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/contexts/app-provider";
import { RequestBodyConfig } from "@/components/request-body-config";
import { AuthConfiguration } from "@/components/auth-configuration";
import { HeaderPresets } from "@/components/header-presets";
import { SaveRequestDialog } from "@/components/save-request-dialog";
import type { KeyValuePair, RequestBody, AuthConfig } from "@/types/app";

const HTTP_METHODS = [
  { value: "GET", color: "bg-green-500" },
  { value: "POST", color: "bg-blue-500" },
  { value: "PUT", color: "bg-yellow-500" },
  { value: "PATCH", color: "bg-orange-500" },
  { value: "DELETE", color: "bg-red-500" },
  { value: "HEAD", color: "bg-purple-500" },
  { value: "OPTIONS", color: "bg-gray-500" },
];

export function RequestInterface() {
  const { currentRequest, sendRequest, isLoading } = useApp();

  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [queryParams, setQueryParams] = useState<KeyValuePair[]>([
    { id: "1", key: "", value: "", enabled: true },
  ]);
  const [headers, setHeaders] = useState<KeyValuePair[]>([
    { id: "1", key: "", value: "", enabled: true },
  ]);
  const [body, setBody] = useState<RequestBody>({ type: "none", content: "" });
  const [auth, setAuth] = useState<AuthConfig>({ type: "none" });

  // Update local state when currentRequest changes
  useEffect(() => {
    if (currentRequest) {
      setMethod(currentRequest.method);
      setUrl(currentRequest.url);
      setQueryParams(
        currentRequest.queryParams.length > 0
          ? currentRequest.queryParams
          : [{ id: "1", key: "", value: "", enabled: true }]
      );
      setHeaders(
        currentRequest.headers.length > 0
          ? currentRequest.headers
          : [{ id: "1", key: "", value: "", enabled: true }]
      );
      setBody(currentRequest.body || { type: "none", content: "" });
      setAuth(currentRequest.auth || { type: "none" });
    }
  }, [currentRequest]);

  const addQueryParam = () => {
    const newParam = {
      id: Date.now().toString(),
      key: "",
      value: "",
      enabled: true,
    };
    setQueryParams([...queryParams, newParam]);
  };

  const removeQueryParam = (id: string) => {
    setQueryParams(queryParams.filter((param) => param.id !== id));
  };

  const updateQueryParam = (
    id: string,
    field: keyof KeyValuePair,
    value: string | boolean
  ) => {
    setQueryParams(
      queryParams.map((param) =>
        param.id === id ? { ...param, [field]: value } : param
      )
    );
  };

  const addHeader = () => {
    const newHeader = {
      id: Date.now().toString(),
      key: "",
      value: "",
      enabled: true,
    };
    setHeaders([...headers, newHeader]);
  };

  const removeHeader = (id: string) => {
    setHeaders(headers.filter((header) => header.id !== id));
  };

  const updateHeader = (
    id: string,
    field: keyof KeyValuePair,
    value: string | boolean
  ) => {
    setHeaders(
      headers.map((header) =>
        header.id === id ? { ...header, [field]: value } : header
      )
    );
  };

  const addPresetHeader = (key: string, value: string) => {
    // Check if header already exists
    const existingHeader = headers.find((h) => h.key === key && h.key !== "");
    if (existingHeader) {
      // Update existing header
      updateHeader(existingHeader.id, "value", value);
    } else {
      // Find first empty header or add new one
      const emptyHeader = headers.find((h) => h.key === "");
      if (emptyHeader) {
        updateHeader(emptyHeader.id, "key", key);
        updateHeader(emptyHeader.id, "value", value);
        updateHeader(emptyHeader.id, "enabled", true);
      } else {
        // Add new header
        const newHeader = {
          id: Date.now().toString(),
          key,
          value,
          enabled: true,
        };
        setHeaders([...headers, newHeader]);
      }
    }
  };

  const handleSendRequest = async () => {
    const request = {
      id: currentRequest?.id || Date.now().toString(),
      name: currentRequest?.name || "Untitled Request",
      method,
      url,
      queryParams,
      headers,
      body,
      auth,
    };

    await sendRequest(request);
  };

  const selectedMethod = HTTP_METHODS.find((m) => m.value === method);

  return (
    <div className="space-y-4">
      {/* Request URL Section */}
      <div className="flex gap-2">
        <Select value={method} onValueChange={setMethod}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Method" />
          </SelectTrigger>
          <SelectContent>
            {HTTP_METHODS.map((method) => (
              <SelectItem key={method.value} value={method.value}>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${method.color}`} />
                  {method.value}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder="Enter request URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1"
        />
        <SaveRequestDialog
          request={{
            method,
            url,
            queryParams,
            headers,
            body,
            auth,
          }}
        />
        <Button onClick={handleSendRequest} disabled={isLoading || !url.trim()}>
          {isLoading ? (
            "Sending..."
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send
            </>
          )}
        </Button>
      </div>

      {/* Method Badge */}
      {selectedMethod && (
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${selectedMethod.color}`} />
            {method}
          </Badge>
        </div>
      )}

      {/* Request Configuration Tabs */}
      <Tabs defaultValue="params" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="params">Params</TabsTrigger>
          <TabsTrigger value="headers">Headers</TabsTrigger>
          <TabsTrigger value="body">Body</TabsTrigger>
          <TabsTrigger value="auth">Auth</TabsTrigger>
        </TabsList>

        <TabsContent value="params" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Query Parameters</h3>
            <Button variant="outline" size="sm" onClick={addQueryParam}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-2">
            {queryParams.map((param) => (
              <div key={param.id} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={param.enabled}
                  onChange={(e) =>
                    updateQueryParam(param.id, "enabled", e.target.checked)
                  }
                  className="w-4 h-4"
                />
                <Input
                  placeholder="Key"
                  value={param.key}
                  onChange={(e) =>
                    updateQueryParam(param.id, "key", e.target.value)
                  }
                  className="flex-1"
                />
                <Input
                  placeholder="Value"
                  value={param.value}
                  onChange={(e) =>
                    updateQueryParam(param.id, "value", e.target.value)
                  }
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeQueryParam(param.id)}
                  disabled={queryParams.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="headers" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Headers</h3>
            <div className="flex gap-2">
              <HeaderPresets onAddHeader={addPresetHeader} />
              <Button variant="outline" size="sm" onClick={addHeader}>
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            {headers.map((header) => (
              <div key={header.id} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={header.enabled}
                  onChange={(e) =>
                    updateHeader(header.id, "enabled", e.target.checked)
                  }
                  className="w-4 h-4"
                />
                <Input
                  placeholder="Header name"
                  value={header.key}
                  onChange={(e) =>
                    updateHeader(header.id, "key", e.target.value)
                  }
                  className="flex-1"
                />
                <Input
                  placeholder="Header value"
                  value={header.value}
                  onChange={(e) =>
                    updateHeader(header.id, "value", e.target.value)
                  }
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeHeader(header.id)}
                  disabled={headers.length === 1}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="body">
          <RequestBodyConfig body={body} onBodyChange={setBody} />
        </TabsContent>

        <TabsContent value="auth">
          <AuthConfiguration auth={auth} onAuthChange={setAuth} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
