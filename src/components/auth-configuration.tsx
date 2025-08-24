import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff } from "lucide-react";
import type { AuthConfig } from "@/types/app";

interface AuthConfigProps {
  auth?: AuthConfig;
  onAuthChange: (auth: AuthConfig) => void;
}

export function AuthConfiguration({ auth, onAuthChange }: AuthConfigProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showToken, setShowToken] = useState(false);

  const currentAuth = auth || { type: "none" };

  const handleTypeChange = (type: string) => {
    onAuthChange({
      type: type as AuthConfig["type"],
    });
  };

  const handleFieldChange = (field: keyof AuthConfig, value: string) => {
    onAuthChange({
      ...currentAuth,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <Tabs value={currentAuth.type} onValueChange={handleTypeChange}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="none">None</TabsTrigger>
          <TabsTrigger value="bearer">Bearer Token</TabsTrigger>
          <TabsTrigger value="basic">Basic Auth</TabsTrigger>
          <TabsTrigger value="api-key">API Key</TabsTrigger>
        </TabsList>

        <TabsContent value="none">
          <div className="text-sm text-muted-foreground py-8 text-center">
            No authentication required for this request.
          </div>
        </TabsContent>

        <TabsContent value="bearer" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bearer-token">Bearer Token</Label>
            <div className="relative">
              <Input
                id="bearer-token"
                type={showToken ? "text" : "password"}
                placeholder="Enter your bearer token"
                value={currentAuth.token || ""}
                onChange={(e) => handleFieldChange("token", e.target.value)}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowToken(!showToken)}
              >
                {showToken ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                <span className="sr-only">
                  {showToken ? "Hide" : "Show"} token
                </span>
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              The token will be sent in the Authorization header as "Bearer{" "}
              {"{token}"}"
            </div>
          </div>
        </TabsContent>

        <TabsContent value="basic" className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter username"
                value={currentAuth.username || ""}
                onChange={(e) => handleFieldChange("username", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={currentAuth.password || ""}
                  onChange={(e) =>
                    handleFieldChange("password", e.target.value)
                  }
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                  <span className="sr-only">
                    {showPassword ? "Hide" : "Show"} password
                  </span>
                </Button>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Basic authentication will encode your credentials in Base64 and
              send them in the Authorization header.
            </div>
          </div>
        </TabsContent>

        <TabsContent value="api-key" className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">API Key</Label>
              <div className="relative">
                <Input
                  id="api-key"
                  type={showToken ? "text" : "password"}
                  placeholder="Enter your API key"
                  value={currentAuth.apiKey || ""}
                  onChange={(e) => handleFieldChange("apiKey", e.target.value)}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowToken(!showToken)}
                >
                  {showToken ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                  <span className="sr-only">
                    {showToken ? "Hide" : "Show"} API key
                  </span>
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="api-key-location">Add to</Label>
              <Select
                value={currentAuth.apiKeyLocation || "header"}
                onValueChange={(value) =>
                  handleFieldChange("apiKeyLocation", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="header">Header</SelectItem>
                  <SelectItem value="query">Query Parameter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-xs text-muted-foreground">
              The API key will be added as a{" "}
              {currentAuth.apiKeyLocation === "query"
                ? "query parameter"
                : "header"}{" "}
              with the name "api-key".
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
